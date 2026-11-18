"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Bell,
  Search,
  ChevronLeft,
  X,
  LayoutDashboard,
  Newspaper,
} from "lucide-react";

const searchableSections = [
  {
    title: "داشبورد",
    description: "نمای کلی پنل مدیریت",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "مدیریت اخبار",
    description: "مشاهده و مدیریت اخبار",
    href: "/admin/news",
    icon: Newspaper,
  },
];

export default function AdminHeader({ user }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredSections = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return searchableSections;

    return searchableSections.filter((section) =>
      `${section.title} ${section.description}`.toLowerCase().includes(query),
    );
  }, [search]);

  function closePanels() {
    setIsSearchOpen(false);
    setIsNotificationsOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#e9e6df] bg-white/95 px-5 backdrop-blur-md sm:px-8 lg:px-10">
      <div className="mr-14 lg:mr-0">
        <p className="text-xs text-[#8f8a7c]">Poya Mes Gilan / Admin</p>

        <h1 className="mt-1 text-sm font-bold sm:text-base">پنل مدیریت</h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={() => {
            setIsSearchOpen((value) => !value);
            setIsNotificationsOpen(false);
          }}
          aria-label="جستجو"
          aria-expanded={isSearchOpen}
          className="flex size-10 items-center justify-center rounded-xl text-[#777] transition hover:bg-[#f5f4f1]"
        >
          {isSearchOpen ? <X size={19} /> : <Search size={19} />}
        </button>

        <button
          type="button"
          onClick={() => {
            setIsNotificationsOpen((value) => !value);
            setIsSearchOpen(false);
          }}
          aria-label="اعلان‌ها"
          aria-expanded={isNotificationsOpen}
          className="relative flex size-10 items-center justify-center rounded-xl text-[#777] transition hover:bg-[#f5f4f1]"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 size-2 rounded-full bg-[#b58d4b]" />
        </button>

        <div className="hidden h-8 w-px bg-[#e9e6df] sm:block" />

        <div className="flex items-center gap-2 text-xs text-[#777]">
          <span className="hidden sm:inline">
            خوش آمدید، {user?.name || "مدیر سیستم"}
          </span>

          <ChevronLeft size={15} />
        </div>
      </div>

      {isSearchOpen && (
        <div className="absolute left-5 right-5 top-[86px] z-50 rounded-2xl border border-[#e9e6df] bg-white p-4 shadow-xl sm:left-8 sm:right-auto sm:w-[380px]">
          <label
            htmlFor="admin-global-search"
            className="mb-3 block text-sm font-semibold"
          >
            جستجو در بخش‌های پنل
          </label>

          <div className="flex items-center gap-2 rounded-xl border border-[#e9e6df] bg-[#f9f8f6] px-3">
            <Search size={17} className="shrink-0 text-[#999]" />

            <input
              id="admin-global-search"
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="نام بخش موردنظر را وارد کنید..."
              className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-[#aaa]"
            />
          </div>

          <div className="mt-3 space-y-1">
            {filteredSections.length > 0 ? (
              filteredSections.map((section) => {
                const Icon = section.icon;

                return (
                  <Link
                    key={section.href}
                    href={section.href}
                    onClick={closePanels}
                    className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-[#f5f4f1]"
                  >
                    <Icon size={19} className="text-[#9a8055]" />

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium">{section.title}</p>

                      <p className="mt-1 text-xs text-[#999]">
                        {section.description}
                      </p>
                    </div>
                  </Link>
                );
              })
            ) : (
              <p className="py-5 text-center text-sm text-[#999]">
                بخشی با این عنوان پیدا نشد.
              </p>
            )}
          </div>
        </div>
      )}

      {isNotificationsOpen && (
        <div className="absolute left-5 right-5 top-[86px] z-50 rounded-2xl border border-[#e9e6df] bg-white p-5 shadow-xl sm:left-8 sm:right-auto sm:w-[340px]">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">اعلان‌ها</h2>

            <button
              type="button"
              onClick={() => setIsNotificationsOpen(false)}
              aria-label="بستن اعلان‌ها"
              className="rounded-lg p-1 text-[#888] hover:bg-[#f5f4f1]"
            >
              <X size={17} />
            </button>
          </div>

          <div className="py-8 text-center">
            <Bell size={27} className="mx-auto mb-3 text-[#b8aa91]" />

            <p className="text-sm font-medium text-[#555]">
              فعلاً اعلانی وجود ندارد
            </p>

            <p className="mt-2 text-xs text-[#999]">
              اعلان‌های مدیریتی در این قسمت نمایش داده می‌شوند.
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
