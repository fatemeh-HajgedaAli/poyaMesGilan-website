"use client";

import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";

import NewsHeading from "./components/NewsHeading";
import NewsCard from "./components/NewsCard";

export default function NewsSection() {
  const params = useParams();

  const locale = params?.locale === "en" ? "en" : "fa";
  const isRTL = locale === "fa";

  const dict = getDictionary(locale);
  const news = dict.news.items;

  return (
    <section
      id="news"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      aria-label={dict.news.sectionLabel}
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
        <NewsHeading title={dict.news.title} />

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 md:gap-5 lg:gap-6">
          {news.map((item) => (
            <NewsCard
              key={item.id}
              item={item}
              locale={locale}
              readMoreLabel={dict.news.readMore}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
