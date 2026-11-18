"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, deleteSession } from "@/lib/auth/session";
import { getClientIp } from "@/lib/auth/client-ip";
import { reserveRateLimits } from "@/lib/auth/rate-limit";
import { requireAdmin } from "@/lib/auth/require-admin";
import { saveContactPage } from "@/features/contact-page/contact-page.service.js";
import { saveAboutPage } from "@/features/about-page/about-page.service.js";

const RATE_LIMIT_POLICY = {
  ip: {
    id: "ip",
    namespace: "login-ip",
    maxAttempts: 10,
    windowMs: 15 * 60 * 1000,
    blockMs: 15 * 60 * 1000,
  },
  accountIp: {
    id: "account-ip",
    namespace: "login-account-ip",
    maxAttempts: 5,
    windowMs: 15 * 60 * 1000,
    blockMs: 15 * 60 * 1000,
  },
};

const INVALID_CREDENTIALS_MESSAGE = "نام کاربری یا رمز عبور اشتباه است.";

export async function loginAction(_prevState, formData) {
  const username = String(formData.get("username") ?? "")
    .trim()
    .toLowerCase();

  const password = String(formData.get("password") ?? "");

  if (!username || !password || username.length > 64 || password.length > 128) {
    return {
      error: "نام کاربری یا رمز عبور نامعتبر است.",
    };
  }

  try {
    const requestHeaders = await headers();
    const ip = getClientIp(requestHeaders);

    const prisma = getPrisma();

    const limits = await reserveRateLimits(prisma, [
      {
        ...RATE_LIMIT_POLICY.ip,
        value: ip,
      },
      {
        ...RATE_LIMIT_POLICY.accountIp,
        value: `${username}:${ip}`,
      },
    ]);

    if (limits.some((limit) => !limit.allowed)) {
      return {
        error:
          "تعداد تلاش‌های ورود بیش از حد مجاز است. کمی بعد دوباره تلاش کنید.",
      };
    }

    const user = await prisma.user.findUnique({
      where: { username },
    });

    if (!user || !user.isActive) {
      return { error: INVALID_CREDENTIALS_MESSAGE };
    }

    const isPasswordValid = await verifyPassword(password, user.passwordHash);

    if (!isPasswordValid) {
      return { error: INVALID_CREDENTIALS_MESSAGE };
    }

    await createSession(user.id);
  } catch (error) {
    console.error("Admin login failed:", error);

    return {
      error: "در حال حاضر امکان ورود وجود ندارد. دوباره تلاش کنید.",
    };
  }

  redirect("/admin");
}

export async function logoutAction() {
  await deleteSession();
  redirect("/admin/login");
}

export async function saveAboutPageAction(data) {
  try {
    await requireAdmin();

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return {
        success: false,
        message: "اطلاعات ارسالی نامعتبر است.",
      };
    }

    const updatedPage = saveAboutPage(data);

    revalidatePath("/fa/about");
    revalidatePath("/en/about");
    revalidatePath("/admin/pages/about");

    return {
      success: true,
      message: "اطلاعات صفحه درباره ما با موفقیت ذخیره شد.",
      data: updatedPage,
    };
  } catch (error) {
    console.error("Save About Page Error:", error);

    return {
      success: false,
      message: "ذخیره اطلاعات صفحه درباره ما انجام نشد.",
    };
  }
}

export async function saveContactPageAction(data) {
  try {
    await requireAdmin();

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return {
        success: false,
        message: "اطلاعات ارسالی نامعتبر است.",
      };
    }

    const updatedPage = saveContactPage(data);

    revalidatePath("/fa/contact");
    revalidatePath("/en/contact");
    revalidatePath("/admin/pages/contact");

    return {
      success: true,
      message: "اطلاعات صفحه تماس با ما با موفقیت ذخیره شد.",
      data: updatedPage,
    };
  } catch (error) {
    console.error("Save Contact Page Error:", error);

    return {
      success: false,
      message: "ذخیره اطلاعات صفحه تماس با ما انجام نشد.",
    };
  }
}

