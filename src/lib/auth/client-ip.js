import "server-only";

import { isIP } from "node:net";

const ALLOWED_HEADERS = new Set(["x-real-ip", "x-forwarded-for"]);

export function getClientIp(requestHeaders) {
  const trustedHeader =
    process.env.TRUSTED_PROXY_IP_HEADER?.trim().toLowerCase();

  if (!trustedHeader || !ALLOWED_HEADERS.has(trustedHeader)) {
    throw new Error("Trusted proxy IP header is not configured correctly.");
  }

  const rawValue = requestHeaders.get(trustedHeader);

  if (!rawValue) {
    throw new Error("Client IP header is missing.");
  }

  const ip =
    trustedHeader === "x-forwarded-for"
      ? rawValue.split(",")[0].trim()
      : rawValue.trim();

  if (!isIP(ip)) {
    throw new Error("Invalid client IP address.");
  }

  return ip;
}
