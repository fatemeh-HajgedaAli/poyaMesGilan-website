
import "server-only";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const globalForPrisma = globalThis;

function createAdapter() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured.");
  }

  let url;

  try {
    url = new URL(connectionString);
  } catch {
    throw new Error("Invalid DATABASE_URL format.");
  }

  if (url.protocol !== "mysql:") {
    throw new Error("DATABASE_URL must use the mysql:// protocol.");
  }

  const host = url.hostname;
  const user = decodeURIComponent(url.username);
  const password = decodeURIComponent(url.password);
  const database = decodeURIComponent(url.pathname.slice(1));
  const port = Number(url.port || 3306);

  if (!host || !user || !database) {
    throw new Error(
      "DATABASE_URL must include host, username, and database name.",
    );
  }

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid database port.");
  }

  return new PrismaMariaDb({
    host,
    port,
    user,
    password,
    database,
    connectionLimit: 5,
  });
}

export function getPrisma() {
  if (!globalForPrisma.prisma) {
    const adapter = createAdapter();

    globalForPrisma.prisma = new PrismaClient({
      adapter,
    });
  }

  return globalForPrisma.prisma;
}
