import Image from "next/image";
import Link from "next/link";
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

import { getContactPage } from "@/features/contact-page/contact-page.service.js";
import { getDictionary } from "@/lib/i18n/index";

const SUPPORTED_LOCALES = ["fa", "en"];

/* =====================================================
   SOCIAL CONFIGURATION
===================================================== */

const SOCIALS = [
  { key: "instagram", label: "Instagram", Icon: Globe2 },
  { key: "telegram", label: "Telegram", Icon: Send },
  { key: "whatsapp", label: "WhatsApp", Icon: MessageCircle },
  { key: "bale", label: "Bale", Icon: Globe2 },
];

function getSocialConfig(value, index) {
  if (typeof value === "string") {
    return {
      url: value.trim(),
      icon: "",
      isActive: true,
      sortOrder: index + 1,
    };
  }

  return {
    url: value?.url?.trim() || "",
    icon: value?.icon || "",
    isActive: value?.isActive ?? true,
    sortOrder: value?.sortOrder ?? index + 1,
  };
}
/* =====================================================
   BREADCRUMB
===================================================== */

function ContactBreadcrumb({ locale, content }) {
  const isRTL = locale === "fa";

  return (
    <nav aria-label={isRTL ? "مسیر صفحه" : "Breadcrumb"} className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
        <li>
          <Link
            href={`/${locale}`}
            className="font-medium text-white/50 transition-colors hover:text-[#d9c9a6]"
          >
            {content.home}
          </Link>
        </li>
      </ol>
    </nav>
  );
}
/* =====================================================
   CONTACT ITEM
===================================================== */

function ContactItem({ Icon, label, value, href, action, empty }) {
  const hasValue = Boolean(value?.trim());

  return (
    <div className="group flex items-start gap-4 rounded-2xl border border-[#17221f]/[0.07] bg-[#f8f6f1] p-4 transition-all duration-300 hover:border-[#c49a6c]/40 hover:bg-white sm:p-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#17221f] text-[#d9c9a6] transition-all duration-300 group-hover:bg-[#c49a6c] group-hover:text-[#17221f]">
        <Icon size={21} strokeWidth={1.7} />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-xs font-semibold text-[#a88a5e]">{label}</h3>

        {hasValue ? (
          <>
            {href ? (
              <a
                href={href}
                className="mt-2 block break-words text-sm font-bold leading-7 text-[#17221f] transition-colors hover:text-[#a88a5e] sm:text-base"
              >
                {value}
              </a>
            ) : (
              <p className="mt-2 break-words text-sm font-bold leading-7 text-[#17221f] sm:text-base">
                {value}
              </p>
            )}

            {action && href && (
              <a
                href={href}
                className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#a88a5e] transition-all hover:gap-3"
              >
                {action}
                <ExternalLink size={13} />
              </a>
            )}
          </>
        ) : (
          <p className="mt-2 text-sm leading-7 text-slate-400">{empty}</p>
        )}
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
      href: phone ? `tel:${phone}` : null,
      action: content.callAction,
      Icon: Phone,
    },
    {
      key: "email",
      label: content.email,
      value: email,
      href: email ? `mailto:${email}` : null,
      action: content.emailAction,
      Icon: Mail,
    },
    {
      key: "workingHours",
      label: content.workingHours,
      value: workingHours,
      href: null,
      action: null,
      Icon: Clock3,
    },
  ];

  return (
    <div className="relative h-full overflow-hidden rounded-3xl border border-[#17221f]/10 bg-white p-6 shadow-[0_20px_60px_rgba(23,34,31,0.06)] sm:p-8 lg:p-9">
      {/* Decorative elements */}

      <div className="pointer-events-none absolute -end-24 -top-24 h-64 w-64 rounded-full border border-[#c49a6c]/10" />

      <div className="pointer-events-none absolute -end-12 -top-12 h-40 w-40 rounded-full border border-[#c49a6c]/10" />

      <div className="relative">
        {/* Heading */}

        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#17221f] text-[#d9c9a6]">
            <MessageCircle size={22} />
          </div>

          <div>
            <span className="text-xs font-semibold text-[#a88a5e]">
              {content.eyebrow}
            </span>

            <h2 className="mt-1 text-xl font-black text-[#17221f] sm:text-2xl">
              {content.information}
            </h2>
          </div>
        </div>

        <p className="mb-7 text-sm leading-8 text-[#17221f]/55">
          {content.informationDescription}
        </p>

        {/* Contact details */}

        <div className="grid gap-4">
          {contactItems.map((item) => (
            <ContactItem key={item.key} {...item} empty={content.empty} />
          ))}
        </div>

        {/* Social media */}

        {socials.length > 0 && (
          <div className="mt-8 border-t border-[#17221f]/10 pt-7">
            <div className="flex items-center gap-3">
              <Globe2 size={18} className="text-[#a88a5e]" />

              <h3 className="text-sm font-bold text-[#17221f]">
                {content.socials}
              </h3>
            </div>

            <p className="mt-2 text-xs leading-7 text-[#17221f]/50">
              {content.socialsDescription}
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {socials.map(({ key, label, url, icon, Icon }) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="group flex h-12 w-12 items-center justify-center rounded-xl border border-[#17221f]/10 bg-[#f8f6f1] transition-all duration-300 hover:-translate-y-1 hover:border-[#c49a6c] hover:bg-[#17221f]"
                >
                  {icon ? (
                    <Image
                      src={icon}
                      alt={label}
                      width={22}
                      height={22}
                      unoptimized
                      className="h-[22px] w-[22px] object-contain"
                    />
                  ) : (
                    <Icon
                      size={20}
                      className="text-[#a88a5e] transition-colors group-hover:text-[#d9c9a6]"
                    />
                  )}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =====================================================
   CONTACT MAP CARD
===================================================== */

function ContactMapCard({ content, address, mapUrl }) {
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    address,
  )}&output=embed`;

  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#17221f] shadow-[0_20px_60px_rgba(23,34,31,0.15)]">
      {/* Map heading */}

      <div className="relative overflow-hidden px-6 pb-7 pt-8 text-white sm:px-8 sm:pt-9">
        <div className="pointer-events-none absolute -end-16 -top-24 h-64 w-64 rounded-full border border-[#d9c9a6]/10" />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d9c9a6]/10 text-[#d9c9a6]">
              <MapPin size={21} />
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

          <p className="mt-5 text-sm leading-8 text-white/55">
            {content.locationDescription}
          </p>

          <div className="mt-5 flex items-start gap-3">
            <MapPin size={18} className="mt-1 shrink-0 text-[#d9c9a6]" />

            <p className="text-sm leading-8 text-white/85">{address}</p>
          </div>
        </div>
      </div>

      {/* Google Maps */}

      <div className="relative min-h-[300px] flex-1 overflow-hidden bg-[#e9e5dc] sm:min-h-[380px]">
        <iframe
          title={content.location}
          src={embedUrl}
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>

      {/* Map action */}

      <div className="relative flex flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-8">
        <div className="flex items-center gap-2 text-xs font-medium text-white/55">
          <Navigation size={15} className="text-[#d9c9a6]" />

          {content.address}
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#d9c9a6] px-5 py-3 text-xs font-bold text-[#17221f] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
        >
          {content.showOnMap}
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}

/* =====================================================
   CONTACT PAGE
===================================================== */

export default async function ContactPage({ params }) {
  const { locale } = await params;

  if (!SUPPORTED_LOCALES.includes(locale)) {
    notFound();
  }

  const isRTL = locale === "fa";

  /* Translations */

  const dict = getDictionary(locale);
  const content = dict.contactPage;

  /* Contact information */

  const contact = getContactPage();

  const phone = contact?.phone?.trim() || "";
  const email = contact?.email?.trim() || "";
  const address = contact?.address?.trim() || "";
  const workingHours = contact?.workingHours?.trim() || "";

  /* Google Maps URL */

  const mapUrl = address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        address,
      )}`
    : "";

  /* Active social links */

  const activeSocials = SOCIALS.map((item, index) => ({
    ...item,
    ...getSocialConfig(contact?.socials?.[item.key], index),
  }))
    .filter((item) => item.isActive && item.url)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen overflow-hidden bg-[#f3eee4] text-[#17221f]"
    >
      {/* =================================================
          HERO
      ================================================= */}

      <section
        className="relative isolate overflow-hidden bg-[#17221f] px-5
       pb-18 pt-24 text-white sm:px-8 sm:pb-36 sm:pt-32 lg:px-12"
      >
        {/* Decorative background */}

        <div className="pointer-events-none absolute -end-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#d9c9a6]/10" />

        <div className="pointer-events-none absolute -end-24 -top-24 h-[340px] w-[340px] rounded-full border border-[#d9c9a6]/10" />

        <div className="pointer-events-none absolute -bottom-48 -start-32 h-[420px] w-[420px] rounded-full bg-[#c49a6c]/[0.07] blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <ContactBreadcrumb locale={locale} content={content} />
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-10 bg-[#c49a6c]" />

            <span className="text-xs font-semibold tracking-[0.2em] text-[#d9c9a6]">
              {content.eyebrow}
            </span>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-3xl font-black leading-[1.8] text-white sm:text-5xl sm:leading-[1.6] lg:text-6xl">
              {content.title}
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-9 text-white/60 sm:text-base sm:leading-10">
              {content.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              {phone && (
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-3 rounded-full bg-[#d9c9a6] px-7 py-4 text-sm font-bold text-[#17221f] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                >
                  <Phone size={17} />
                  {content.callAction}
                </a>
              )}

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#d9c9a6] hover:bg-white/10"
                >
                  <Mail size={17} />
                  {content.emailAction}
                </a>
              )}
            </div>
          </div>

          <div className="absolute bottom-[-5rem] start-0 hidden h-px w-full bg-white/10 lg:block" />
        </div>
      </section>

      {/* =================================================
          CONTACT INFORMATION + MAP
      ================================================= */}

      <section className="relative z-10 px-5 pb-24 sm:px-8 lg:px-12 lg:pb-32">
        <div className="mx-auto max-w-6xl">
          {/* Cards */}

          <div className="grid items-stretch gap-6 lg:grid-cols-2 mt-10">
            <ContactInformationCard
              content={content}
              phone={phone}
              email={email}
              workingHours={workingHours}
              socials={activeSocials}
            />

            {address ? (
              <ContactMapCard
                content={content}
                address={address}
                mapUrl={mapUrl}
              />
            ) : (
              <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-dashed border-[#17221f]/20 bg-white/50 p-8 text-center">
                <div>
                  <MapPin size={32} className="mx-auto text-[#a88a5e]" />

                  <p className="mt-4 text-sm font-semibold text-[#17221f]/60">
                    {content.empty}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================
          BOTTOM CTA
      ================================================= */}
      <section className="px-5 pb-16 sm:px-8 lg:px-12 lg:pb-12 -mt-12">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#17221f] px-6 py-14 text-center sm:px-12 sm:py-20">
          {/* Decorative elements */}

          <div className="pointer-events-none absolute -end-20 -top-32 h-72 w-72 rounded-full border border-[#d9c9a6]/10" />

          <div className="pointer-events-none absolute -start-20 -bottom-32 h-72 w-72 rounded-full border border-[#d9c9a6]/10" />

          <div className="relative">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#d9c9a6]">
              {content.eyebrow}
            </span>

            <h2 className="mt-6 text-2xl font-black leading-relaxed text-white sm:text-4xl">
              {content.footerTitle}
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-9 text-white/60 sm:text-base">
              {content.footerDescription}
            </p>

            <Link
              href={`/${locale}#contact`}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#17221f] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d9c9a6]"
            >
              <BackIcon size={17} />
              {content.home}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
