"use client";

import { useState, useCallback } from "react";
import { useParams, usePathname, useRouter } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";

export function useHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const params = useParams();
  const pathname = usePathname();
  const router = useRouter();

  const locale = params?.locale === "en" ? "en" : "fa";
  const nextLocale = locale === "fa" ? "en" : "fa";
  const isFa = locale === "fa";

  const dictionary = getDictionary(locale);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen((previous) => !previous);
  }, []);

  const changeLanguage = useCallback(() => {
    const segments = (pathname || `/${locale}`).split("/").filter(Boolean);

    if (segments[0] === "fa" || segments[0] === "en") {
      segments[0] = nextLocale;
    } else {
      segments.unshift(nextLocale);
    }

    setIsOpen(false);

    router.push(`/${segments.join("/")}`);
  }, [pathname, locale, nextLocale, router]);

  return {
    isOpen,
    locale,
    isFa,
    dictionary,
    closeMenu,
    toggleMenu,
    changeLanguage,
  };
}
