"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";

import FooterNavigation from "./footer/FooterNavigation";
import FooterSocials from "./footer/FooterSocials";

const LOGO = "/images/logo/logo.webp";

export default function Footer() {
  const params = useParams();

  const locale = params?.locale === "en" ? "en" : "fa";
  const isFa = locale === "fa";

  const dict = getDictionary(locale);
  const { footer: text, common } = dict;

  const navigationLinks = [
    { key: "home", href: "#home", label: common.home },
    { key: "about", href: "#about", label: common.about },
    { key: "services", href: "#services", label: common.services },
    { key: "projects", href: "#projects", label: common.projects },
    { key: "news", href: "#news", label: common.news },
    { key: "contact", href: "#contact", label: common.contact },
  ];

  return (
    <footer
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className="
        bg-[#111c20]
        px-5 pb-8 pt-14
        text-white
        sm:px-8
        md:px-10 md:pb-10 md:pt-20
      "
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Logo */}
        <div className="flex justify-center">
          <Link href={`/${locale}`} aria-label={text.home}>
            <Image
              src={LOGO}
              alt={dict.company.name}
              width={160}
              height={115}
              className="h-20 w-auto object-contain md:h-28"
            />
          </Link>
        </div>

        {/* Navigation */}
        <FooterNavigation
          locale={locale}
          ariaLabel={text.ariaLabel}
          links={navigationLinks}
        />

        {/* Divider */}
        <div className="mt-4 h-[2px] w-full bg-white md:mt-4" />

        {/* Bottom Row */}
        <div
          className="
            mt-8 flex flex-col-reverse
            items-center justify-between gap-6
            md:mt-10 md:flex-row
          "
        >
          {/* Copyright */}
          <p
            className="
              text-center text-xs
              font-light leading-7
              tracking-wide text-white
              sm:text-sm
              md:text-base
            "
          >
            {text.copyright}
          </p>

          {/* Social Links */}
          <FooterSocials labels={text} />
        </div>
      </div>
    </footer>
  );
}
