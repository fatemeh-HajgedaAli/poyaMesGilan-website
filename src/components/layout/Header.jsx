"use client";

import { useState } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Languages, Menu, X, ArrowUpLeft, ArrowUpRight } from "lucide-react";

import { getDictionary } from "@/lib/i18n/index";

export default function Header() {
  const [open, setOpen] = useState(false);

  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const locale = params?.locale === "en" ? "en" : "fa";
  const nextLocale = locale === "fa" ? "en" : "fa";
  const isFa = locale === "fa";

  const t = getDictionary(locale);

  const links = [
    { href: "#about", label: t.common.about, number: "01" },
    { href: "#services", label: t.common.services, number: "02" },
    { href: "#projects", label: t.common.projects, number: "03" },
    { href: "#process", label: t.common.process, number: "04" },
    { href: "#news", label: t.common.news, number: "05" },
    { href: "#contact", label: t.common.contact, number: "06" },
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

  function closeMenu() {
    setOpen(false);
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-4">
        <div className="w-full max-w-[1100px]
         overflow-hidden rounded-b-[24px]
          border border-white/10 bg-[#262b30]/95 text-white shadow-xl backdrop-blur-xl sm:rounded-b-[32px]">
          <div
            dir={isFa ? "rtl" : "ltr"}
            className="flex h-[68px] items-center justify-between px-4 sm:h-[76px] sm:px-8"
          >
            {/* Logo */}

            <a
              href={`/${locale}`}
              aria-label={t.company.name}
              onClick={closeMenu}
              className="flex shrink-0 items-center"
            >
              <img
                src="/images/logo/logo.webp"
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
                <span>{isFa ? "EN" : "فا"}</span>
              </button>

              <span className="h-7 w-px bg-white/20" />

              {/* Menu Toggle */}

              <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? t.common.closeMenu : t.common.menu}
                aria-expanded={open}
                aria-controls="header-navigation"
                className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-white/10 transition-all duration-300 hover:border-[#d9c9a6]/50 hover:bg-[#d9c9a6]/10"
              >
                <span
                  className={`absolute inset-0 rounded-full bg-[#d9c9a6]/10 transition-transform duration-500 ${
                    open ? "scale-100" : "scale-0"
                  }`}
                />

                <span className="relative transition-transform duration-300 group-hover:rotate-90">
                  {open ? <X size={23} /> : <Menu size={23} />}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Backdrop */}

        <button
          type="button"
          aria-label={t.common.closeMenu}
          tabIndex={open ? 0 : -1}
          onClick={closeMenu}
          className={`fixed inset-0 z-[-1] bg-black/50 backdrop-blur-[3px] transition-all duration-500 ${
            open
              ? "pointer-events-auto visible opacity-100"
              : "pointer-events-none invisible opacity-0"
          }`}
        />
      </header>

      {/* Side Navigation */}

      <nav
        id="header-navigation"
        dir={isFa ? "rtl" : "ltr"}
        aria-label={t.common.menu}
        aria-hidden={!open}
        inert={!open}
        className={`
          fixed top-[84px] z-[60]
          w-[min(88vw,390px)]
          overflow-hidden rounded-[28px]
          border border-white/10
          bg-[#262b30]/95
          text-white shadow-2xl
          backdrop-blur-2xl
          transition-[transform,opacity,visibility]
          duration-700
          ease-[cubic-bezier(0.22,1,0.36,1)]
          sm:top-[96px]
          ${isFa ? "right-3 sm:right-6" : "left-3 sm:left-6"}
          ${
            open
              ? "visible translate-x-0 opacity-100"
              : isFa
                ? "invisible translate-x-[110%] opacity-0"
                : "invisible -translate-x-[110%] opacity-0"
          }
        `}
      >
        {/* Drawer Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-6 py-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#d9c9a6]">
              Navigation
            </span>

            <h2 className="mt-2 text-xl font-bold">{t.common.menu}</h2>
          </div>

          <span className="text-xs tracking-widest text-white/40">01 — 05</span>
        </div>

        {/* Links */}

        <ul className="px-4 py-5">
          {links.map((link, index) => (
            <li
              key={link.href}
              style={{
                transitionDelay: open ? `${150 + index * 75}ms` : "0ms",
              }}
              className={`
                transition-all duration-500
                ${
                  open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }
              `}
            >
              <a
                href={`/${locale}${link.href}`}
                onClick={closeMenu}
                className="group relative flex items-center justify-between overflow-hidden rounded-xl px-4 py-4 transition-colors duration-300 hover:bg-white/[0.06]"
              >
                <span className="absolute inset-y-2 start-0 w-[3px] origin-center scale-y-0 rounded-full bg-[#d9c9a6] transition-transform duration-300 group-hover:scale-y-100" />

                <span className="flex items-center gap-4">
                  <span className="text-[11px] tabular-nums text-[#d9c9a6]/60">
                    {link.number}
                  </span>

                  <span className="text-base font-medium transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#d9c9a6]">
                    {link.label}
                  </span>
                </span>

                {isFa ? (
                  <ArrowUpLeft
                    size={17}
                    className="text-white/30 transition-all duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:text-[#d9c9a6]"
                  />
                ) : (
                  <ArrowUpRight
                    size={17}
                    className="text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#d9c9a6]"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Drawer Footer */}

        <div className="border-t border-white/10 px-6 py-5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/40">{t.company.name}</span>

            <span className="text-[10px] tracking-[0.2em] text-[#d9c9a6]">
              POYA MES GILAN
            </span>
          </div>
        </div>
      </nav>
    </>
  );
}
