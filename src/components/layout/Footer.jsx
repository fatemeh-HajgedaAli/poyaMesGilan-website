"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";

import FooterNavigation from "./footer/FooterNavigation";
import FooterSocials from "./footer/FooterSocials";

const LOGO = "/images/logo/logo.webp";

export default function Footer({ contactData }) {
  const params = useParams();

  const locale = params?.locale === "en" ? "en" : "fa";
  const isFa = locale === "fa";

  const dict = getDictionary(locale);
  const common = dict.common;

  const footerText = {
    home: common.home,
    ariaLabel: common.footerNavigation,
    copyright: dict.company.name,
    ...dict.footer,
  };

  const navigationLinks = [
    { key: "home", href: "#home", label: common.home },
    { key: "about", href: "#about", label: common.about },
    { key: "services", href: "#services", label: common.services },
    { key: "contact", href: "#contact", label: common.contact },
    { key: "projects", href: "#projects", label: common.projects },
    { key: "news", href: "#news", label: common.news },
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
        <div className="flex justify-center">
          <Link href={`/${locale}`} aria-label={footerText.home}>
            <Image
              src={LOGO}
              alt={dict.company.name}
              width={160}
              height={115}
              className="h-20 w-auto object-contain md:h-28"
            />
          </Link>
        </div>

        <FooterNavigation
          locale={locale}
          ariaLabel={footerText.ariaLabel}
          links={navigationLinks}
        />

        <div className="mt-4 h-[2px] w-full bg-white md:mt-4" />

        <div
          className="
            mt-8 flex flex-col-reverse
            items-center justify-between gap-6
            md:mt-10 md:flex-row
          "
        >
          <p
            className="
              text-center text-xs
              font-light leading-7
              tracking-wide text-white
              sm:text-sm
              md:text-base
            "
          >
            {footerText.copyright}
          </p>

          <FooterSocials labels={footerText} socials={contactData?.socials} />
        </div>
      </div>
    </footer>
  );
}
