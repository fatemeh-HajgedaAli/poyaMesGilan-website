import Image from "next/image";
import Link from "@/components/common/DemoLink";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Globe2,
  ExternalLink,
  Navigation,
} from "lucide-react";

import { getDictionary } from "@/lib/i18n/index";

import { getContactPage } from "@/features/contact-page/contact-page.service.js";

/* =====================================================
   SUPPORTED LANGUAGES
===================================================== */

const SUPPORTED_LOCALES = ["fa", "en"];

/* =====================================================
   COMPANY CONTACT CONFIGURATION
===================================================== */

const CONTACT_CONFIG = {
  phone: "01332589460",

  phoneHref: "+981332589460",

  email: "Pouyamesgilan@gmail.com",

  address: {
    fa: "استان گیلان، رشت، خیابان رودباری، کوچه کاج، ساختمان رامبد، طبقه اول",

    en: "1st Floor, Rambod Building, Kaj Alley, Roudbari Street, Rasht, Gilan, Iran",
  },

  workingHours: {
    fa: "",
    en: "",
  },

  map: {
    latitude: 37.26855289180384,
    longitude: 49.57815393805504,
    zoom: 17,
  },

  socials: {
    instagram: {
      url: "https://www.instagram.com/Pouyamesgilan/",
      username: "Pouyamesgilan",
      icon: "",
      isActive: true,
      sortOrder: 1,
    },

    telegram: {
      url: "",
      username: "",
      icon: "",
      isActive: false,
      sortOrder: 2,
    },

    whatsapp: {
      url: "",
      username: "",
      icon: "",
      isActive: false,
      sortOrder: 3,
    },

    bale: {
      url: "",
      username: "",
      icon: "",
      isActive: false,
      sortOrder: 4,
    },
  },
};

/* =====================================================
   ADDITIONAL TRANSLATIONS
===================================================== */

const CONTACT_TRANSLATIONS = {
  fa: {
    home: "صفحه اصلی",

    contact: "تماس با ما",

    city: "رشت، گیلان",

    mapAction: "مشاهده محدوده در گوگل مپ",

    mapDescription:
      "نقشه زیر محدوده خیابان رودباری را نمایش می‌دهد. برای دریافت راهنمایی دقیق‌تر با دفتر تماس بگیرید.",

    socialLabels: {
      instagram: "اینستاگرام",
      telegram: "تلگرام",
      whatsapp: "واتساپ",
      bale: "بله",
    },
  },

  en: {
    home: "Home",

    contact: "Contact Us",

    city: "Rasht, Gilan",

    mapAction: "View Area on Google Maps",

    mapDescription:
      "The map shows the area around Roudbari Street. Please contact our office for precise directions.",

    socialLabels: {
      instagram: "Instagram",
      telegram: "Telegram",
      whatsapp: "WhatsApp",
      bale: "Bale",
    },
  },
};

/* =====================================================
   INSTAGRAM ICON
===================================================== */

function InstagramIcon({ size = 22, strokeWidth = 1.8, className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />

      <circle cx="12" cy="12" r="4" />

      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* =====================================================
   SOCIAL MEDIA ICONS
===================================================== */

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  telegram: Send,
  whatsapp: MessageCircle,
  bale: Globe2,
};

/* =====================================================
   SOCIAL MEDIA HELPERS
===================================================== */

function getSocialConfig(value, index) {
  if (typeof value === "string") {
    return {
      url: value.trim(),
      username: "",
      icon: "",
      isActive: true,
      sortOrder: index + 1,
    };
  }

  return {
    url: typeof value?.url === "string" ? value.url.trim() : "",

    username: typeof value?.username === "string" ? value.username.trim() : "",

    icon: typeof value?.icon === "string" ? value.icon.trim() : "",

    isActive: value?.isActive ?? true,

    sortOrder: value?.sortOrder ?? index + 1,
  };
}

function isValidSocialUrl(url) {
  if (!url) {
    return false;
  }

  try {
    const parsedUrl = new URL(url);

    return parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:";
  } catch {
    return false;
  }
}

/* =====================================================
   WORKING HOURS HELPER
===================================================== */

function getWorkingHours(value, locale) {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    return locale === "fa" ? value.trim() : "";
  }

  if (typeof value === "object" && typeof value[locale] === "string") {
    return value[locale].trim();
  }

  return "";
}

/* =====================================================
   BREADCRUMB
===================================================== */

function ContactBreadcrumb({ locale }) {
  const translations = CONTACT_TRANSLATIONS[locale];

  return (
    <nav
      aria-label={locale === "fa" ? "مسیر صفحه" : "Breadcrumb"}
      className="mb-9"
    >
      <ol className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
        <li>
          <Link
            href={`/poyaMesGilan-website/${locale}/`}
            className="font-medium text-white/60 transition-colors duration-300 hover:text-[#d9c9a6]"
          >
            {translations.home}
          </Link>
        </li>

        <li aria-hidden="true" className="text-white/30">
          /
        </li>

        <li aria-current="page" className="font-semibold text-[#d9c9a6]">
          {translations.contact}
        </li>
      </ol>
    </nav>
  );
}

/* =====================================================
   CONTACT ITEM
===================================================== */

function ContactItem({ Icon, label, value, href, action, direction = "auto" }) {
  if (!value?.trim()) {
    return null;
  }

  return (
    <div className="group flex items-start gap-4 rounded-2xl border border-[#17221f]/[0.07] bg-[#f8f6f1] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#c49a6c]/40 hover:bg-white hover:shadow-md sm:p-5">
      {/* Icon */}

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17221f] text-[#d9c9a6] transition-all duration-300 group-hover:bg-[#c49a6c] group-hover:text-[#17221f]">
        <Icon size={21} strokeWidth={1.7} />
      </div>

      {/* Contact details */}

      <div className="min-w-0 flex-1">
        <h3 className="text-xs font-bold text-[#87683e]">{label}</h3>

        {href ? (
          <a
            href={href}
            className="mt-2 block text-sm font-bold leading-7 text-[#17221f] transition-colors hover:text-[#a88a5e] sm:text-base"
          >
            <bdi dir={direction} className="[overflow-wrap:anywhere]">
              {value}
            </bdi>
          </a>
        ) : (
          <p className="mt-2 break-words text-sm font-bold leading-7 text-[#17221f] sm:text-base">
            <bdi dir={direction}>{value}</bdi>
          </p>
        )}

        {action && href && (
          <a
            href={href}
            className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#87683e] transition-all duration-300 hover:gap-3"
          >
            {action}

            <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
}

/* =====================================================
   SOCIAL MEDIA SECTION
===================================================== */

function ContactSocials({ content, socials }) {
  if (!socials?.length) {
    return null;
  }

  return (
    <div className="mt-8 border-t border-[#17221f]/10 pt-7">
      {/* Heading */}

      <div className="flex items-center gap-3">
        <Globe2 size={19} className="text-[#a88a5e]" />

        <h3 className="text-sm font-bold text-[#17221f]">{content.socials}</h3>
      </div>

      <p className="mt-2 text-xs leading-7 text-[#17221f]/65">
        {content.socialsDescription}
      </p>

      {/* Social links */}

      <div className="mt-5 grid gap-3">
        {socials.map(({ key, label, url, username, icon, Icon }) => (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={username ? `${label} @${username}` : label}
            className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-[#17221f]/10 bg-[#f8f6f1] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#c49a6c] hover:bg-[#17221f] hover:shadow-lg"
          >
            <div className="flex min-w-0 items-center gap-3">
              {/* Social icon */}

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#87683e] shadow-sm transition-all duration-300 group-hover:bg-[#d9c9a6] group-hover:text-[#17221f]">
                {icon ? (
                  <Image
                    src={icon}
                    alt=""
                    width={25}
                    height={25}
                    unoptimized
                    className="h-[25px] w-[25px] object-contain"
                  />
                ) : (
                  <Icon size={24} strokeWidth={1.7} />
                )}
              </div>

              {/* Social details */}

              <div className="min-w-0">
                <span className="block text-sm font-bold text-[#17221f] transition-colors group-hover:text-white">
                  {label}
                </span>

                {username && (
                  <span
                    dir="ltr"
                    className="mt-1 block text-xs font-semibold text-[#87683e] transition-colors [overflow-wrap:anywhere] group-hover:text-[#d9c9a6]"
                  >
                    @{username}
                  </span>
                )}
              </div>
            </div>

            <ExternalLink
              size={18}
              className="shrink-0 text-[#a88a5e] transition-all duration-300 group-hover:scale-110 group-hover:text-[#d9c9a6]"
            />
          </a>
        ))}
      </div>
    </div>
  );
}

/* =====================================================
   CONTACT INFORMATION CARD
===================================================== */

function ContactInformationCard({
  content,
  phone,
  email,
  workingHours,
  socials,
}) {
  const contactItems = [
    {
      key: "phone",
      label: content.phone,
      value: phone,
      href: `tel:${CONTACT_CONFIG.phoneHref}`,
      action: content.callAction,
      direction: "ltr",
      Icon: Phone,
    },

    {
      key: "email",
      label: content.email,
      value: email,
      href: `mailto:${email}`,
      action: content.emailAction,
      direction: "ltr",
      Icon: Mail,
    },

    {
      key: "workingHours",
      label: content.workingHours,
      value: workingHours,
      href: null,
      action: null,
      direction: "auto",
      Icon: Clock3,
    },
  ];

  return (
    <div className="relative h-full min-w-0 overflow-hidden rounded-3xl border border-[#17221f]/10 bg-white p-5 shadow-[0_20px_60px_rgba(23,34,31,0.06)] sm:p-8 lg:p-9">
      {/* Decorative elements */}

      <div className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full border border-[#c49a6c]/10" />

      <div className="pointer-events-none absolute -end-12 -top-12 h-40 w-40 rounded-full border border-[#c49a6c]/10" />

      <div className="relative">
        {/* Heading */}

        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17221f] text-[#d9c9a6]">
            <MessageCircle size={23} />
          </div>

          <div>
            <span className="text-xs font-semibold text-[#87683e]">
              {content.eyebrow}
            </span>

            <h2 className="mt-1 text-xl font-black text-[#17221f] sm:text-2xl">
              {content.information}
            </h2>
          </div>
        </div>

        {/* Description */}

        <p className="mb-7 text-sm leading-8 text-[#17221f]/65">
          {content.informationDescription}
        </p>

        {/* Contact items */}

        <div className="grid gap-4">
          {contactItems
            .filter((item) => item.value?.trim())
            .map(({ key, ...item }) => (
              <ContactItem key={key} {...item} />
            ))}
        </div>

        {/* Social networks */}

        <ContactSocials content={content} socials={socials} />
      </div>
    </div>
  );
}

/* =====================================================
   GOOGLE MAP CARD
===================================================== */

function ContactMapCard({ content, locale, address }) {
  const translations = CONTACT_TRANSLATIONS[locale];

  const { latitude, longitude, zoom } = CONTACT_CONFIG.map;

  const coordinates = `${latitude},${longitude}`;

  const embedUrl =
    `https://maps.google.com/maps` +
    `?ll=${coordinates}` +
    `&z=${zoom}` +
    `&hl=${locale}` +
    `&output=embed`;

  const mapUrl =
    `https://www.google.com/maps/@?api=1` +
    `&map_action=map` +
    `&center=${coordinates}` +
    `&zoom=${zoom}` +
    `&hl=${locale}`;

  return (
    <div className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl bg-[#17221f] shadow-[0_20px_60px_rgba(23,34,31,0.15)]">
      {/* Map header */}

      <div className="relative overflow-hidden px-6 pb-7 pt-8 text-white sm:px-8 sm:pt-9">
        {/* Decorative circles */}

        <div className="pointer-events-none absolute -end-16 -top-24 h-64 w-64 rounded-full border border-[#d9c9a6]/10" />

        <div className="pointer-events-none absolute -end-8 -top-12 h-40 w-40 rounded-full border border-[#d9c9a6]/10" />

        <div className="relative">
          {/* Heading */}

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#d9c9a6]/10 text-[#d9c9a6]">
              <MapPin size={22} />
            </div>

            <div>
              <span className="text-xs font-semibold text-[#d9c9a6]">
                {content.eyebrow}
              </span>

              <h2 className="mt-1 text-xl font-black sm:text-2xl">
                {content.location}
              </h2>
            </div>
          </div>

          {/* Office address */}

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.05] p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <MapPin size={17} className="shrink-0 text-[#d9c9a6]" />

              <h3 className="text-xs font-bold text-[#d9c9a6]">
                {content.address}
              </h3>
            </div>

            <address className="mt-3 text-sm font-semibold not-italic leading-8 text-white/90 sm:text-base">
              {address}
            </address>
          </div>

          {/* Map description */}

          <p className="mt-5 text-xs leading-7 text-white/65 sm:text-sm">
            {translations.mapDescription}
          </p>
        </div>
      </div>

      {/* Google map */}

      <div className="relative min-h-[300px] flex-1 overflow-hidden bg-[#e9e5dc] sm:min-h-[380px]">
        <iframe
          key={locale}
          title={content.location}
          src={embedUrl}
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>

      {/* Map footer */}

      <div className="relative flex flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-8">
        <div className="flex items-center gap-2 text-xs font-medium text-white/65">
          <Navigation size={16} className="text-[#d9c9a6]" />

          {translations.city}
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d9c9a6] px-5 py-3 text-xs font-bold text-[#17221f] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
        >
          {translations.mapAction}

          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}

/* =====================================================
   MAIN CONTACT PAGE
===================================================== */

export default async function ContactPage({ params }) {
  /* Language */

  const { locale } = await params;

  if (!SUPPORTED_LOCALES.includes(locale)) {
    notFound();
  }

  const isRTL = locale === "fa";

  /* Dictionary */

  const dict = getDictionary(locale);

  const content = dict.contactPage;

  const translations = CONTACT_TRANSLATIONS[locale];

  /* Optional database information */

  let contact = null;

  try {
    contact = await getContactPage();
  } catch (error) {
    console.error("Could not load contact information:", error);
  }

  /* Company information */

  const phone = isRTL ? CONTACT_CONFIG.phone : CONTACT_CONFIG.phoneHref;

  const email = CONTACT_CONFIG.email;

  const address = CONTACT_CONFIG.address[locale];

  const workingHours =
    CONTACT_CONFIG.workingHours[locale] ||
    getWorkingHours(contact?.workingHours, locale);

  /* Active social networks */

  const activeSocials = Object.entries(CONTACT_CONFIG.socials)
    .map(([key, config], index) => {
      const socialData =
        key === "instagram" ? config : (contact?.socials?.[key] ?? config);

      const socialConfig = getSocialConfig(socialData, index);

      return {
        key,

        ...socialConfig,

        label: translations.socialLabels[key],

        Icon: SOCIAL_ICONS[key] || Globe2,
      };
    })
    .filter((item) => item.isActive && isValidSocialUrl(item.url))
    .sort((a, b) => a.sortOrder - b.sortOrder);

  /* Direction icon */

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen overflow-hidden bg-[#f3eee4] text-[#17221f]"
    >
      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="relative isolate overflow-hidden bg-[#17221f] px-5 pb-20 pt-24 text-white sm:px-8 sm:pb-36 sm:pt-32 lg:px-12">
        {/* Background decorations */}

        <div className="pointer-events-none absolute -end-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#d9c9a6]/10" />

        <div className="pointer-events-none absolute -end-24 -top-24 h-[340px] w-[340px] rounded-full border border-[#d9c9a6]/10" />

        <div className="pointer-events-none absolute -bottom-48 -start-32 h-[420px] w-[420px] rounded-full bg-[#c49a6c]/[0.07] blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          {/* Breadcrumb */}

          <ContactBreadcrumb locale={locale} />

          {/* Eyebrow */}

          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c49a6c]" />

            <span
              className={`text-xs font-semibold text-[#d9c9a6] ${
                isRTL ? "" : "tracking-[0.2em]"
              }`}
            >
              {content.eyebrow}
            </span>
          </div>

          {/* Hero title */}

          <div className="max-w-4xl">
            <h1 className="text-3xl font-black leading-[1.8] text-white sm:text-5xl sm:leading-[1.6] lg:text-6xl">
              {content.title}
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-9 text-white/70 sm:text-base sm:leading-10">
              {content.description}
            </p>
          </div>

          {/* Decorative line */}

          <div className="absolute bottom-[-5rem] start-0 hidden h-px w-full bg-white/10 lg:block" />
        </div>
      </section>

      {/* =================================================
          CONTACT INFORMATION AND MAP
      ================================================= */}

      <section className="relative z-10 px-5 pb-24 pt-10 sm:px-8 lg:px-12 lg:pb-32 lg:pt-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-stretch gap-6 lg:grid-cols-2">
            {/* Contact information */}

            <ContactInformationCard
              content={content}
              phone={phone}
              email={email}
              workingHours={workingHours}
              socials={activeSocials}
            />

            {/* Map */}

            <ContactMapCard
              content={content}
              locale={locale}
              address={address}
            />
          </div>
        </div>
      </section>

      {/* =================================================
          BOTTOM CTA
      ================================================= */}

      <section className="relative -mt-12 px-5 pb-16 sm:px-8 lg:px-12 lg:pb-12">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#17221f] px-6 py-14 text-center sm:px-12 sm:py-20">
          {/* Decorations */}

          <div className="pointer-events-none absolute -end-20 -top-32 h-72 w-72 rounded-full border border-[#d9c9a6]/10" />

          <div className="pointer-events-none absolute -start-20 -bottom-32 h-72 w-72 rounded-full border border-[#d9c9a6]/10" />

          <div className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#c49a6c]/10 blur-3xl" />

          {/* CTA content */}

          <div className="relative">
            <span
              className={`text-xs font-semibold text-[#d9c9a6] ${
                isRTL ? "" : "tracking-[0.2em]"
              }`}
            >
              {content.eyebrow}
            </span>

            <h2 className="mt-6 text-2xl font-black leading-relaxed text-white sm:text-4xl">
              {content.footerTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-white/70 sm:text-base">
              {content.footerDescription}
            </p>

            {/* CTA buttons */}

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={`/poyaMesGilan-website/${locale}/#contact`}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#d9c9a6] px-8 py-4 text-sm font-bold text-[#17221f] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
              >
                <BackIcon size={17} />

                {content.home}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
