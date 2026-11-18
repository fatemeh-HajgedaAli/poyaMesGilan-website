import "dotenv/config";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../src/generated/prisma/client.ts";
import { hashPassword } from "../src/lib/auth/password.js";

function createDatabaseAdapter() {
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

  let user;
  let password;
  let database;

  try {
    user = decodeURIComponent(url.username);
    password = decodeURIComponent(url.password);
    database = decodeURIComponent(url.pathname.slice(1));
  } catch {
    throw new Error("DATABASE_URL contains invalid encoded values.");
  }

  const host = url.hostname;
  const port = Number(url.port || 3306);

  if (!host || !user || !database) {
    throw new Error(
      "DATABASE_URL must include host, username, and database name.",
    );
  }

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid database port in DATABASE_URL.");
  }

  return new PrismaMariaDb({
    host,
    port,
    user,
    password,
    database,
    connectionLimit: 2,
  });
}

async function createAdmin() {
  const username = process.env.ADMIN_USERNAME?.trim().toLowerCase();
  const name = process.env.ADMIN_NAME?.trim();
  const password = process.env.ADMIN_PASSWORD;

  if (!username || !/^[a-z0-9._-]{3,32}$/.test(username)) {
    throw new Error("ADMIN_USERNAME is invalid.");
  }

  if (!name || name.length > 80) {
    throw new Error("ADMIN_NAME is invalid.");
  }

  if (!password || password.length < 12 || password.length > 128) {
    throw new Error(
      "ADMIN_PASSWORD must contain between 12 and 128 characters.",
    );
  }

  const adapter = createDatabaseAdapter();
  const prisma = new PrismaClient({ adapter });

  try {
    const existingUser = await prisma.user.findFirst({
      select: { id: true },
    });

    if (existingUser) {
      throw new Error("An admin account already exists. Bootstrap cancelled.");
    }

    const passwordHash = await hashPassword(password);

    const admin = await prisma.user.create({
      data: {
        username,
        name,
        passwordHash,
        isActive: true,
      },
      select: {
        id: true,
        username: true,
        name: true,
      },
    });

    console.log("Admin account created successfully.");
    console.log(`Username: ${admin.username}`);
    console.log(`Name: ${admin.name}`);
  } finally {
    await prisma.$disconnect();
  }
}

createAdmin().catch((error) => {
  console.error("Admin bootstrap failed:", error.message);
  process.exitCode = 1;
});
