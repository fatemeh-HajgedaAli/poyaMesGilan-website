import "server-only";

import { redirect } from "next/navigation";

import { getCurrentSession } from "./session.js";
import { UnauthorizedError } from "./errors.js";

const isMockAuthEnabled =
  process.env.NODE_ENV === "development" &&
  process.env.ADMIN_MOCK_AUTH === "true";

const mockSession = {
  user: {
    id: "dev-admin",
    name: "مدیر آزمایشی",
    username: "dev-admin",
  },
  sessionId: "dev-session",
};

export async function requireAdmin() {
  if (isMockAuthEnabled) {
    return mockSession;
  }

  const session = await getCurrentSession();

  if (!session) {
    throw new UnauthorizedError();
  }

  return session;
}

export async function requireAdminPage() {
  try {
    return await requireAdmin();
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      redirect("/admin/login");
    }

    throw error;
  }
}
