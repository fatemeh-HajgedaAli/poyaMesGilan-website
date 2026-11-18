import "server-only";

import { createHmac, randomUUID } from "node:crypto";

const SECRET_PATTERN = /^[a-f0-9]{64}$/i;

function getRateLimitSecret() {
  const secret = process.env.RATE_LIMIT_SECRET;

  if (!secret || !SECRET_PATTERN.test(secret)) {
    throw new Error("RATE_LIMIT_SECRET is missing or invalid.");
  }

  return secret;
}

export function createRateLimitKey(namespace, value) {
  if (
    typeof namespace !== "string" ||
    !namespace ||
    typeof value !== "string" ||
    !value
  ) {
    throw new Error("Invalid rate-limit identifier.");
  }

  return createHmac("sha256", getRateLimitSecret())
    .update(`${namespace}:${value}`)
    .digest("hex");
}

export async function reserveRateLimits(prisma, reservations) {
  if (!Array.isArray(reservations) || reservations.length === 0) {
    throw new Error("At least one rate-limit reservation is required.");
  }

  const entries = reservations.map((reservation) => {
    const { id, namespace, value, maxAttempts, windowMs, blockMs } =
      reservation;

    const windowMicroseconds = windowMs * 1000;
    const blockMicroseconds = blockMs * 1000;

    if (
      typeof id !== "string" ||
      !id ||
      !Number.isInteger(maxAttempts) ||
      maxAttempts < 1 ||
      !Number.isSafeInteger(windowMs) ||
      windowMs < 1 ||
      !Number.isSafeInteger(blockMs) ||
      blockMs < 1 ||
      !Number.isSafeInteger(windowMicroseconds) ||
      !Number.isSafeInteger(blockMicroseconds)
    ) {
      throw new Error("Invalid rate-limit reservation.");
    }

    return {
      id,
      bucketKey: createRateLimitKey(namespace, value),
      maxAttempts,
      windowMicroseconds,
      blockMicroseconds,
    };
  });

  if (new Set(entries.map((entry) => entry.id)).size !== entries.length) {
    throw new Error("Rate-limit reservation IDs must be unique.");
  }

  const sortedEntries = [...entries].sort((a, b) =>
    a.bucketKey < b.bucketKey ? -1 : a.bucketKey > b.bucketKey ? 1 : 0,
  );

  return prisma.$transaction(async (tx) => {
    for (const entry of sortedEntries) {
      await tx.$executeRaw`
        INSERT INTO login_rate_limits (
          id,
          bucketKey,
          attempts,
          windowStartedAt,
          blockedUntil,
          updatedAt
        )
        VALUES (
          ${randomUUID()},
          ${entry.bucketKey},
          0,
          UTC_TIMESTAMP(3),
          NULL,
          UTC_TIMESTAMP(3)
        )
        ON DUPLICATE KEY UPDATE
          bucketKey = VALUES(bucketKey)
      `;
    }

    const lockedEntries = [];

    for (const entry of sortedEntries) {
      const rows = await tx.$queryRaw`
        SELECT
          attempts,
          CASE
            WHEN blockedUntil > UTC_TIMESTAMP(3) THEN 1
            ELSE 0
          END AS isBlocked,
          CASE
            WHEN blockedUntil IS NOT NULL
              AND blockedUntil <= UTC_TIMESTAMP(3) THEN 1
            ELSE 0
          END AS blockExpired,
          CASE
            WHEN windowStartedAt <= DATE_SUB(
              UTC_TIMESTAMP(3),
              INTERVAL ${entry.windowMicroseconds} MICROSECOND
            ) THEN 1
            ELSE 0
          END AS windowExpired,
          CASE
            WHEN blockedUntil > UTC_TIMESTAMP(3)
            THEN GREATEST(
              1,
              TIMESTAMPDIFF(
                MICROSECOND,
                UTC_TIMESTAMP(3),
                blockedUntil
              ) DIV 1000
            )
            ELSE 0
          END AS retryAfterMs
        FROM login_rate_limits
        WHERE bucketKey = ${entry.bucketKey}
        FOR UPDATE
      `;

      if (!rows[0]) {
        throw new Error("Rate-limit bucket could not be retrieved.");
      }

      lockedEntries.push({
        ...entry,
        row: rows[0],
      });
    }

    const blockedEntries = lockedEntries.filter(
      (entry) => Number(entry.row.isBlocked) === 1,
    );

    if (blockedEntries.length > 0) {
      return entries.map((entry) => {
        const locked = lockedEntries.find((item) => item.id === entry.id);
        const blocked = Number(locked.row.isBlocked) === 1;

        return {
          id: entry.id,
          allowed: !blocked,
          attempts: Number(locked.row.attempts),
          retryAfterMs: Number(locked.row.retryAfterMs),
        };
      });
    }

    const results = new Map();

    for (const entry of lockedEntries) {
      const { row } = entry;

      const shouldReset =
        Number(row.blockExpired) === 1 || Number(row.windowExpired) === 1;

      const currentAttempts = shouldReset ? 0 : Number(row.attempts);
      const nextAttempts = currentAttempts + 1;
      const shouldBlock = nextAttempts >= entry.maxAttempts;

      await tx.$executeRaw`
        UPDATE login_rate_limits
        SET
          attempts = ${nextAttempts},
          windowStartedAt = CASE
            WHEN ${shouldReset ? 1 : 0} = 1
            THEN UTC_TIMESTAMP(3)
            ELSE windowStartedAt
          END,
          blockedUntil = CASE
            WHEN ${shouldBlock ? 1 : 0} = 1
            THEN DATE_ADD(
              UTC_TIMESTAMP(3),
              INTERVAL ${entry.blockMicroseconds} MICROSECOND
            )
            ELSE NULL
          END,
          updatedAt = UTC_TIMESTAMP(3)
        WHERE bucketKey = ${entry.bucketKey}
      `;

      results.set(entry.id, {
        id: entry.id,
        allowed: true,
        attempts: nextAttempts,
        retryAfterMs: 0,
      });
    }

    return entries.map((entry) => results.get(entry.id));
  });
}
