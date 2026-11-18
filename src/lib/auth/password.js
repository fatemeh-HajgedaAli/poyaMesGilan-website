import "server-only";

import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";

const scrypt = promisify(scryptCallback);

const KEY_LENGTH = 64;
const SALT_LENGTH = 16;

const SCRYPT_OPTIONS = {
  N: 16384,
  r: 8,
  p: 1,
  maxmem: 64 * 1024 * 1024,
};

export async function hashPassword(password) {
  if (typeof password !== "string" || password.length < 8) {
    throw new Error("Password must contain at least 8 characters.");
  }

  const salt = randomBytes(SALT_LENGTH);

  const derivedKey = await scrypt(password, salt, KEY_LENGTH, SCRYPT_OPTIONS);

  return [
    "scrypt",
    SCRYPT_OPTIONS.N,
    SCRYPT_OPTIONS.r,
    SCRYPT_OPTIONS.p,
    salt.toString("hex"),
    derivedKey.toString("hex"),
  ].join("$");
}

export async function verifyPassword(password, storedHash) {
  if (typeof password !== "string" || typeof storedHash !== "string") {
    return false;
  }

  const parts = storedHash.split("$");

  if (parts.length !== 6 || parts[0] !== "scrypt") {
    return false;
  }

  const [, n, r, p, saltHex, keyHex] = parts;

  const N = Number(n);
  const rValue = Number(r);
  const pValue = Number(p);

  if (
    !Number.isSafeInteger(N) ||
    !Number.isSafeInteger(rValue) ||
    !Number.isSafeInteger(pValue) ||
    N < 2 ||
    (N & (N - 1)) !== 0 ||
    rValue < 1 ||
    pValue < 1 ||
    N > 32768 ||
    rValue > 16 ||
    pValue > 4 ||
    !/^[a-f0-9]{32}$/i.test(saltHex) ||
    !/^[a-f0-9]{128}$/i.test(keyHex)
  ) {
    return false;
  }

  try {
    const salt = Buffer.from(saltHex, "hex");
    const originalKey = Buffer.from(keyHex, "hex");

    const derivedKey = await scrypt(password, salt, originalKey.length, {
      N,
      r: rValue,
      p: pValue,
      maxmem: 64 * 1024 * 1024,
    });

    return timingSafeEqual(originalKey, derivedKey);
  } catch {
    return false;
  }
}
