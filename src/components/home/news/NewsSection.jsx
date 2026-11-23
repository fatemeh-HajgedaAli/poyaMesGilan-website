"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { getDictionary } from "@/lib/i18n/index";

import NewsHeading from "./components/NewsHeading";
import NewsCard from "./components/NewsCard";

export default function NewsSection() {
  const params = useParams();

  const locale = params?.locale === "en" ? "en" : "fa";
  const isRTL = locale === "fa";

  const dict = getDictionary(locale);
  const news = dict.news.items;

  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % news.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + news.length) % news.length);
  };

  if (!news.length) return null;

  return (
    <section
      id="news"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      aria-label={dict.news.sectionLabel}
      className="
        flex min-h-[100svh] items-center
        overflow-hidden
        bg-sand-light
        px-4 py-10
        sm:px-8
        md:px-10
        lg:px-12 lg:py-10
      "
    >
      <div className="mx-auto w-full max-w-5xl">
        <NewsHeading title={dict.news.title} />

        {/* Mobile Slider */}
        <div className="md:hidden">
          <div className="overflow-hidden">
            <div
              className="
                flex
                transition-transform
                duration-500
                ease-in-out
              "
              style={{
                transform: `translateX(${activeIndex * (isRTL ? 100 : -100)}%)`,
              }}
            >
              {news.map((item) => (
                <div key={item.id} className="w-full shrink-0 px-1">
                  <NewsCard
                    item={item}
                    locale={locale}
                    readMoreLabel={dict.news.readMore}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Slider Controls */}
          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={prevSlide}
              aria-label={isRTL ? "اسلاید قبلی" : "Previous slide"}
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full border border-[#17221f]/20
                text-[#17221f]
                transition-all duration-300
                hover:bg-[#17221f] hover:text-white
                active:scale-95
              "
            >
              {isRTL ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
            </button>

            {/* Pagination */}
            <div className="flex items-center gap-2" aria-live="polite">
              {news.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={
                    isRTL
                      ? `رفتن به اسلاید ${index + 1}`
                      : `Go to slide ${index + 1}`
                  }
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`
                    h-2 rounded-full
                    transition-all duration-300
                    ${
                      activeIndex === index
                        ? "w-7 bg-[#17221f]"
                        : "w-2 bg-[#17221f]/25"
                    }
                  `}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={nextSlide}
              aria-label={isRTL ? "اسلاید بعدی" : "Next slide"}
              className="
                flex h-11 w-11 items-center justify-center
                rounded-full border border-[#17221f]/20
                text-[#17221f]
                transition-all duration-300
                hover:bg-[#17221f] hover:text-white
                active:scale-95
              "
            >
              {isRTL ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden grid-cols-2 gap-5 md:grid lg:gap-6">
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
