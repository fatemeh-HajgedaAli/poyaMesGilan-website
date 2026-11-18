"use client";

import Link from "next/link";
import { useActionState } from "react";
import { LockKeyhole, ShieldCheck, LoaderCircle } from "lucide-react";

import { loginAction } from "../../actions";

const initialState = {
  error: null,
};

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <main
      dir="rtl"
      lang="fa"
      className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-5 py-12 font-vazir"
    >
      <div className="w-full max-w-[440px]">
        {/* Brand */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl border border-[#d9c9a8]/20 bg-[#d9c9a8]/10">
            <ShieldCheck size={30} className="text-[#d9c9a8]" />
          </div>

          <p className="text-xs tracking-[0.2em] text-[#d9c9a8]">
            POYA MES GILAN
          </p>

          <h1 className="mt-4 text-2xl font-bold text-white">
            ورود به پنل مدیریت
          </h1>

          <p className="mt-3 text-sm text-[#999]">
            برای ادامه، اطلاعات حساب مدیریتی خود را وارد کنید.
          </p>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl border border-white/10 bg-[#16181a] p-7 shadow-2xl sm:p-9">
          <div className="mb-7 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-[#d9c9a8]/10">
              <LockKeyhole size={19} className="text-[#d9c9a8]" />
            </div>

            <div>
              <h2 className="text-sm font-bold text-white">حساب مدیر سیستم</h2>
              <p className="mt-1 text-xs text-[#888]">دسترسی اختصاصی مدیریت</p>
            </div>
          </div>

          <form action={formAction} className="space-y-5">
            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="mb-2 block text-xs text-[#ccc]"
              >
                نام کاربری
              </label>

              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                maxLength={64}
                placeholder="نام کاربری خود را وارد کنید"
                disabled={isPending}
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 text-sm text-white outline-none transition placeholder:text-[#666] focus:border-[#d9c9a8] disabled:opacity-50"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-xs text-[#ccc]"
              >
                رمز عبور
              </label>

              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                maxLength={128}
                placeholder="رمز عبور خود را وارد کنید"
                disabled={isPending}
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0a0a0a] px-4 text-sm text-white outline-none transition placeholder:text-[#666] focus:border-[#d9c9a8] disabled:opacity-50"
              />
            </div>

            {/* Error Message */}
            {state?.error && (
              <div
                role="alert"
                aria-live="polite"
                className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs leading-6 text-red-400"
              >
                {state.error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isPending}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#d9c9a8] text-sm font-bold text-[#16181a] transition hover:bg-[#cbbb9b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  در حال بررسی...
                </>
              ) : (
                "ورود به پنل"
              )}
            </button>
          </form>
        </div>

        {/* Back to Website */}
        <div className="mt-7 text-center">
          <Link
            href="/"
            className="text-xs text-[#888] transition hover:text-[#d9c9a8]"
          >
            بازگشت به وب‌سایت
          </Link>
        </div>
      </div>
    </main>
  );
}
