
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getContactPage } from "@/features/contact-page/contact-page.service.js";

const SUPPORTED_LOCALES = ["fa", "en"];

const CONTENT = {
  fa: {
    eyebrow: "ارتباط با ما",
    title: "با ما در ارتباط باشید",
    description:
      "برای دریافت اطلاعات بیشتر، مشاوره یا همکاری، از راه‌های ارتباطی زیر با ما تماس بگیرید.",
    phone: "شماره تماس",
    email: "ایمیل",
    address: "آدرس",
    workingHours: "ساعات کاری",
    socials: "ما را در شبکه‌های اجتماعی دنبال کنید",
    home: "بازگشت به صفحه اصلی",
    empty: "اطلاعاتی ثبت نشده است.",
  },
  en: {
    eyebrow: "CONTACT US",
    title: "Get in Touch With Us",
    description:
      "For more information, consultation, or cooperation, contact us through the details below.",
    phone: "Phone",
    email: "Email",
    address: "Address",
    workingHours: "Working Hours",
    socials: "Follow us on social media",
    home: "Back to Home",
    empty: "No information has been provided.",
  },
};

const SOCIALS = [
  { key: "instagram", label: "Instagram" },
  { key: "telegram", label: "Telegram" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "bale", label: "Bale" },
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

export default async function ContactPage({ params }) {
  const { locale } = await params;

  if (!SUPPORTED_LOCALES.includes(locale)) {
    notFound();
  }

  const content = CONTENT[locale];
  const contact = getContactPage();

  const details = [
    {
      key: "phone",
      label: content.phone,
      value: contact?.phone,
      href: contact?.phone
        ? `tel:${contact.phone.trim()}`
        : null,
    },
    {
      key: "email",
      label: content.email,
      value: contact?.email,
      href: contact?.email
        ? `mailto:${contact.email.trim()}`
        : null,
    },
    {
      key: "address",
      label: content.address,
      value: contact?.address,
      href: null,
    },
    {
      key: "workingHours",
      label: content.workingHours,
      value: contact?.workingHours,
      href: null,
    },
  ];

  const activeSocials = SOCIALS.map((item, index) => ({
    ...item,
    ...getSocialConfig(contact?.socials?.[item.key], index),
  }))
    .filter((item) => item.isActive && item.url)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <main
      dir={locale === "fa" ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen bg-[#f8f7f4] px-4 py-16 sm:px-8 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-14 max-w-3xl text-center">
          <span className="text-sm font-bold tracking-widest text-[#a88b59]">
            {content.eyebrow}
          </span>

          <h1 className="mt-5 text-3xl font-black text-[#14252a] sm:text-5xl">
            {content.title}
          </h1>

          <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-[#b89b68]" />

          <p className="mt-6 text-sm leading-8 text-slate-600 sm:text-base sm:leading-9">
            {content.description}
          </p>
        </header>

        <section className="grid gap-5 sm:grid-cols-2">
          {details.map((item) => (
            <div
              key={item.key}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-8"
            >
              <h2 className="text-base font-bold text-[#a88b59]">
                {item.label}
              </h2>

              {item.value?.trim() ? (
                item.href ? (
                  <a
                    href={item.href}
                    className="mt-4 block break-words text-base font-semibold leading-8 text-[#14252a] transition hover:text-[#a88b59]"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-4 break-words text-base font-semibold leading-8 text-[#14252a]">
                    {item.value}
                  </p>
                )
              ) : (
                <p className="mt-4 text-sm text-slate-400">
                  {content.empty}
                </p>
              )}
            </div>
          ))}
        </section>

        {activeSocials.length > 0 && (
          <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-lg font-bold text-[#14252a]">
              {content.socials}
            </h2>

            <div className="mt-6 flex flex-wrap gap-3">
              {activeSocials.map(({ key, label, url, icon }) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex items-center gap-3 rounded-full border border-[#b89b68]/40 px-5 py-3 text-sm font-semibold text-[#14252a] transition hover:border-[#a88b59] hover:bg-[#a88b59] hover:text-white"
                >
                  {icon && (
                    <Image
                      src={icon}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                      className="h-6 w-6 object-contain"
                    />
                  )}

                  {label}
                </a>
              ))}
            </div>
          </section>
        )}

        <div className="mt-12 text-center">
          <Link
            href={`/${locale}`}
            className="inline-flex rounded-full bg-[#14252a] px-8 py-3.5 text-sm font-bold text-white transition hover:bg-[#a88b59]"
          >
            {content.home}
          </Link>
        </div>
      </div>
    </main>
  );
}
