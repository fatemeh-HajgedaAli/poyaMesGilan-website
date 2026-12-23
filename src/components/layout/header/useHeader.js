"use client";

import { useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { getDictionary } from "@/lib/i18n/index";

const BASE_PATH = "/poyaMesGilan-website";

export function useHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const params = useParams();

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
    setIsOpen(false);

    const { pathname, search, hash } = window.location;

    const relativePath = pathname.startsWith(BASE_PATH)
      ? pathname.slice(BASE_PATH.length)
      : pathname;

    const segments = relativePath
      .split("/")
      .filter(Boolean);

    if (["fa", "en"].includes(segments[0])) {
      segments[0] = nextLocale;
    } else {
      segments.unshift(nextLocale);
    }

    const nextPath =
      `${BASE_PATH}/${segments.join("/")}/${search}${hash}`;

    window.location.assign(nextPath);
  }, [nextLocale]);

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