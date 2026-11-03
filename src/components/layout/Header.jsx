"use client";

import { useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Languages, Menu, X } from "lucide-react";

import { getDictionary } from "@/lib/i18n/index";

export default function Header() {
  const [open, setOpen] = useState(false);

  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const locale = params?.locale === "en" ? "en" : "fa";
  const nextLocale = locale === "fa" ? "en" : "fa";

  const t = getDictionary(locale);

  const links = [
    { href: "#services", label: t.common.services },
    { href: "#projects", label: t.common.projects },
    { href: "#process", label: t.common.process },
    { href: "#news", label: t.common.news },
    { href: "#contact", label: t.common.contact },
  ];

  function changeLanguage() {
    const segments = (pathname || `/${locale}`).split("/").filter(Boolean);

    if (segments[0] === "fa" || segments[0] === "en") {
      segments[0] = nextLocale;
    } else {
      segments.unshift(nextLocale);
    }

    setOpen(false);
    router.push(`/${segments.join("/")}`);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-4">
      <div className="w-full max-w-[1100px] overflow-hidden rounded-b-[24px] border border-white/10 bg-[#262b30]/95 text-white shadow-xl backdrop-blur-xl sm:rounded-b-[32px]">
        {/* Main Header */}
        <div
          dir={locale === "fa" ? "rtl" : "ltr"}
          className="flex h-[68px] items-center justify-between px-4 sm:h-[76px] sm:px-8"
        >
          {/* Logo */}
          <a
            href={`/${locale}`}
            aria-label={t.company.name}
            className="flex shrink-0 items-center"
          >
            <img
              src="/images/logo.webp"
              alt={t.company.name}
              className="h-9 w-auto sm:h-11"
            />
          </a>

          {/* Controls */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Language */}
            <button
              type="button"
              onClick={changeLanguage}
              aria-label={t.common.language}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold transition-colors hover:text-[#d9c9a6]"
            >
              <Languages size={22} />
              <span>{locale === "fa" ? "EN" : "فا"}</span>
            </button>

            <span className="h-7 w-px bg-white/20" />

            {/* Menu Toggle */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? t.common.closeMenu : t.common.menu}
              aria-expanded={open}
              aria-controls="header-navigation"
              className="rounded-lg p-2 transition-colors hover:text-[#d9c9a6]"
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        {open && (
          <nav
            id="header-navigation"
            dir={locale === "fa" ? "rtl" : "ltr"}
            aria-label={t.common.menu}
            className="border-t border-white/10 px-5 py-4 sm:px-8"
          >
            <ul className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group relative block w-fit rounded-lg px-3 py-3 text-sm transition-colors hover:text-[#d9c9a6] sm:py-2 sm:text-base"
                  >
                    {link.label}

                    <span
                      className={`absolute bottom-1 ${
                        locale === "fa"
                          ? "right-3 origin-right"
                          : "left-3 origin-left"
                      } h-px w-[calc(100%-24px)] scale-x-0 bg-[#d9c9a6] transition-transform duration-300 group-hover:scale-x-100`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
