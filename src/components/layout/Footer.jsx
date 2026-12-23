"use client";

import Image from "next/image";
import Link from "@/components/common/DemoLink";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";

import FooterNavigation from "./footer/FooterNavigation";
import FooterSocials from "./footer/FooterSocials";

const LOGO = "/poyaMesGilan-website/images/logo/icon.png";

// Developer Website
const DEVELOPER_WEBSITE = "https://hooman1.ir";

export default function Footer({ contactData }) {
  const params = useParams();

  const locale = params?.locale === "en" ? "en" : "fa";
  const isFa = locale === "fa";

  const dict = getDictionary(locale);
  const common = dict.common;

  const currentYear = new Date().getFullYear();

  const footerText = {
    home: common.home,
    ariaLabel: common.footerNavigation,
    ...dict.footer,
  };

  const navigationLinks = [
    { key: "home", href: "#home", label: common.home },
    { key: "about", href: "/about", label: common.about },
    { key: "services", href: "#services", label: common.services },
    { key: "contact", href: "/contact", label: common.contact },
    { key: "projects", href: "#projects", label: common.projects },
    { key: "news", href: "#news", label: common.news },
  ];

  return (
    <footer
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className="
        bg-[#111c20]
        px-5 pb-6 pt-14
        text-white
        sm:px-8
        md:px-10 md:pb-8 md:pt-20
      "
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Logo */}
        <div className="flex justify-center">
          <Link href={`/poyaMesGilan-website/${locale}/`} aria-label={footerText.home}>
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
          ariaLabel={footerText.ariaLabel}
          links={navigationLinks}
        />

        {/* Divider */}
        <div className="mt-4 h-px w-full bg-white/20" />

        {/* Bottom Footer */}
        <div className="mt-8 md:mt-10">
          {/* Social Links */}
          <div className="mb-7 flex justify-center">
            <FooterSocials labels={footerText} socials={contactData?.socials} />
          </div>

          {/* Copyright & Developer Bar */}
          <div
            className="
              flex flex-col items-center justify-between
              gap-4 rounded-2xl
              border border-white/[0.08]
              bg-white/[0.035]
              px-5 py-5
              text-center
              sm:px-6
              md:flex-row md:gap-5
              md:text-start
            "
          >
            {/* Copyright */}
            <div className="flex items-center gap-2.5">
              <span
                className="
                  flex h-8 w-8 shrink-0 items-center justify-center
                  rounded-full bg-white/[0.07]
                  text-sm text-[#d9b77a]
                "
                aria-hidden="true"
              >
                ©
              </span>

              <p
                className="
                  text-xs font-light leading-7
                  text-white/65
                  sm:text-sm
                "
              >
                {currentYear} {dict.company.name}
                <span className="mx-1.5 text-white/30">|</span>
                {isFa ? "تمامی حقوق محفوظ است." : "All rights reserved."}
              </p>
            </div>

            {/* Divider */}
            <div
              className="
                hidden h-8 w-px
                bg-white/15
                md:block
              "
              aria-hidden="true"
            />

            {/* Developer Credit */}
            <div
              className="
                flex flex-wrap items-center
                justify-center gap-2
                text-xs sm:text-sm
              "
            >
              <span className="text-white/45">
                {isFa
                  ? "طراحی و توسعه وب‌سایت"
                  : "Website designed & developed by"}
              </span>

              <Link
                href={DEVELOPER_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  isFa
                    ? "وب‌سایت شرکت توسعه وب هومن"
                    : "Houman Web Development website"
                }
                className="
                  group inline-flex items-center gap-1.5
                  font-bold text-[#d9b77a]
                  transition-colors duration-300
                  hover:text-white
                "
              >
                <span>
                  {isFa ? "شرکت توسعه وب هومن" : "Houman Web Development"}
                </span>

                {/* External Link Icon */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="
                    h-3.5 w-3.5
                    transition-transform duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                >
                  <path
                    d="M7 4H16V13M16 4L5 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
