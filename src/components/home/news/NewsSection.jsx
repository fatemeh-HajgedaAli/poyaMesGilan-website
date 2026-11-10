"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 md:h-6 md:w-6"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
    </svg>
  );
}

function ArrowUpLeftIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 md:h-7 md:w-7"
      aria-hidden="true"
    >
      <path d="M17 17L7 7" />
      <path d="M7 16V7h9" />
    </svg>
  );
}

export default function NewsSection() {
  const params = useParams();

  const locale = params.locale === "en" ? "en" : "fa";
  const isRTL = locale === "fa";

  const t = getDictionary(locale);
  const news = t.news.items;

  return (
    <section
      id="news"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      aria-label={t.news.sectionLabel}
      className="
        flex min-h-[100svh] items-center
        overflow-hidden
        bg-[#f5f5f5]
        px-4 py-10
        sm:px-8
        md:px-10
        lg:px-12 lg:py-10
      "
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Section Title */}
        <div className="mb-7 text-center sm:mb-9 lg:mb-8">
          <h2 className="inline-block text-2xl font-bold text-[#111c20] sm:text-3xl md:text-4xl">
            {t.news.title}
          </h2>

          <span className="mx-auto mt-3 block h-[3px] w-20 rounded-full bg-[#a66a3f] sm:w-24 md:w-32" />
        </div>

        {/* News Cards */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-5 lg:gap-6">
          {news.map((item) => (
            <article
              key={item.id}
              className="
                flex flex-col overflow-hidden
                rounded-2xl
                bg-[#111c20]
                text-white
                shadow-xl
                transition-transform duration-300
                hover:-translate-y-1
                lg:rounded-3xl
              "
            >
              {/* Image */}
              <div className="relative h-44 w-full overflow-hidden sm:h-52 md:h-48 lg:h-[210px] xl:h-[230px]">
                {" "}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="
                    object-cover
                    transition-transform duration-700
                    hover:scale-105
                  "
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#111c20] to-transparent" />
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:pb-5 lg:px-5 lg:pb-5">
                {" "}
                {/* Title */}
                <h3 className="line-clamp-2 text-base font-bold leading-7 sm:text-lg sm:leading-7">
                  {" "}
                  {item.title}
                </h3>
                {/* Excerpt */}
                <p className="mt-2 line-clamp-2 text-xs leading-6 text-white/70 sm:text-sm sm:leading-7">
                  {" "}
                  {item.excerpt}
                </p>
                {/* Footer */}
                <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                  {" "}
                  <time
                    dateTime={item.dateTime}
                    className="flex items-center gap-2 text-xs text-white/80 sm:text-sm"
                  >
                    <CalendarIcon />
                    <span>{item.date}</span>
                  </time>
                  <Link
                    href={`/${locale}/${item.href}`}
                    aria-label={`${t.news.readMore}: ${item.title}`}
                    className="
                      flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-xl
                      bg-[#d9cbb0]
                      text-[#111c20]
                      transition duration-300
                      hover:scale-105
                      hover:bg-[#c49a6c]
                      sm:h-12 sm:w-12
                    "
                  >
                    <ArrowUpLeftIcon />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
