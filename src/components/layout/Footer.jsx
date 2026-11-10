"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";

const LOGO = "/images/logo/logo.webp";

const SOCIALS = [
  {
    key: "instagram",
    href: "https://instagram.com/",
    icon: InstagramIcon,
  },
  {
    key: "telegram",
    href: "https://t.me/",
    icon: TelegramIcon,
  },
  {
    key: "whatsapp",
    href: "https://wa.me/",
    icon: WhatsappIcon,
  },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M12 0a12 12 0 100 24 12 12 0 000-24zm5.6 8.2l-1.9 8.9c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-3 5.4-4.9c.2-.2-.1-.3-.4-.1l-6.7 4.2-2.9-.9c-.6-.2-.6-.6.1-.9l11.3-4.4c.5-.2 1 .1.8 1z" />
    </svg>
  );
}

function WhatsappIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-full w-full"
      aria-hidden="true"
    >
      <path d="M3 21l1.7-5.1A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1L3 21z" />
      <path
        d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.500z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export default function Footer() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";
  const isFa = currentLocale === "fa";

  const dict = getDictionary(currentLocale);
  const text = dict.footer;
  const common = dict.common;

  const basePath = `/${currentLocale}`;

  const NAV_LINKS = [
    {
      key: "home",
      href: "#home",
      label: common.home,
      number: "01",
    },
    {
      key: "about",
      href: "#about",
      label: common.about,
      number: "02",
    },
    {
      key: "services",
      href: "#services",
      label: common.services,
      number: "03",
    },
    {
      key: "projects",
      href: "#projects",
      label: common.projects,
      number: "04",
    },
    {
      key: "news",
      href: "#news",
      label: common.news,
      number: "05",
    },
    {
      key: "contact",
      href: "#contact",
      label: common.contact,
      number: "06",
    },
  ];

  return (
    <footer
      dir={isFa ? "rtl" : "ltr"}
      lang={currentLocale}
      className="
        bg-[#111c20]
        px-4 pb-8 pt-14
        text-white
        md:px-10 md:pb-12 md:pt-24
      "
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Logo */}
        <div className="flex justify-center">
          <Link href={basePath} aria-label={text.home}>
            <Image
              src={LOGO}
              alt={dict.company.name}
              width={160}
              height={115}
              className="h-20 w-auto md:h-28"
            />
          </Link>
        </div>

        {/* Navigation */}
        <nav aria-label={text.ariaLabel} className="mt-10 md:mt-16">
          <ul
            className="
              flex flex-wrap items-center justify-center
              gap-x-8 gap-y-4
              md:justify-between md:gap-x-0
            "
          >
            {NAV_LINKS.map((link) => (
              <li key={link.key}>
                <Link
                  href={`${basePath}${link.href}`}
                  className="
                    group flex items-center gap-2
                    text-base font-medium
                    transition-colors duration-300
                    hover:text-[#d9cbb0]
                    md:text-xl lg:text-2xl
                  "
                >
                  <span>{link.label}</span>

                
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Divider */}
        <div className="mt-8 h-px w-full bg-white/30 md:mt-12" />

        {/* Bottom Row */}
        <div
          className="
            mt-8 flex flex-col-reverse
            items-center gap-6
            md:mt-12 md:flex-row md:justify-between
          "
        >
          {/* Social Links */}
          <ul className="flex items-center gap-5 md:gap-6" dir="ltr">
            {SOCIALS.map(({ key, href, icon: Icon }) => (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={text[key]}
                  className="
                    block h-8 w-8
                    transition-all duration-300
                    hover:scale-110
                    hover:text-[#d9cbb0]
                    md:h-10 md:w-10
                  "
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>

          {/* Copyright */}
          <p
            className="
              text-center text-sm
              leading-7 text-white/90
              md:text-lg
            "
          >
            {text.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
