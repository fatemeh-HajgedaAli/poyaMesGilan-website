"use client";
import { logoutAction } from "@/app/admin/actions";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  BriefcaseBusiness,
  FolderKanban,
  PanelsTopLeft,
  Settings,
  X,
  Menu,
  ChevronLeft,
  LogOut,
} from "lucide-react";

const navigation = [
  {
    title: "داشبورد",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "مدیریت اخبار",
    href: "/admin/news",
    icon: Newspaper,
  },
  {
    title: "مدیریت خدمات",
    href: "/admin/services",
    icon: BriefcaseBusiness,
  },
  {
    title: "مدیریت پروژه‌ها",
    href: "/admin/projects",
    icon: FolderKanban,
  },
  {
    title: "مدیریت صفحات",
    href: "/admin/pages",
    icon: PanelsTopLeft,
  },
  {
    title: "تنظیمات",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar({ user }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="باز کردن منوی مدیریت"
        className="fixed right-4 top-4 z-40 flex size-11 items-center justify-center rounded-xl border border-[#e5e2dc] bg-white text-[#16181a] shadow-sm lg:hidden"
      >
        <Menu size={21} />
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="بستن منو"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        dir="rtl"
        className={`
          fixed inset-y-0 right-0 z-50 flex w-[270px]
          flex-col bg-[#16181a] text-white
          transition-transform duration-300
          lg:sticky lg:top-0 lg:h-screen lg:translate-x-0
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Brand */}
        <div className="flex h-[90px] shrink-0 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[#d9c9a8]">
              پویا مس گیلان
            </h2>
            <p className="mt-1 text-[11px] text-white/45">Poya Mes Gilan</p>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="بستن منو"
            className="rounded-lg p-2 text-white/60 hover:bg-white/10 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-[11px] font-medium text-white/35">
            منوی اصلی
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    group flex items-center gap-3 rounded-xl
                    px-4 py-3 text-sm transition-all duration-200
                    ${
                      active
                        ? "bg-[#d9c9a8] font-semibold text-[#16181a]"
                        : "text-white/60 hover:bg-white/5 hover:text-white"
                    }
                  `}
                >
                  <Icon size={19} strokeWidth={1.8} />

                  <span className="flex-1">{item.title}</span>

                  {active && <ChevronLeft size={16} />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-[#d9c9a8] text-sm font-bold text-[#16181a]">
            {user?.name?.trim()?.charAt(0) || "م"}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">
              {user?.name || "مدیر سیستم"}
            </p>

            <p className="mt-1 truncate text-[11px] text-white/40">
              {user?.username || "حساب مدیریت"}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
