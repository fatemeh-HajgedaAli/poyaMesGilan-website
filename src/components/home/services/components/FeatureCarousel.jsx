"use client";

import { useRef } from "react";

export default function FeatureCarousel({ features = [], isFa }) {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector("article");
    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = 20;
    const amount = (cardWidth + gap) * direction;

    slider.scrollBy({
      left: isFa ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full">
      {/* Navigation - Mobile & Tablet */}
      <div
        dir="rtl"
        className="mb-7 flex items-center justify-end gap-2 lg:hidden"
      >
        {/* Next */}
        <button
          type="button"
          onClick={() => scroll(isFa ? -1 : 1)}
          aria-label={isFa ? "ویژگی بعدی" : "Next feature"}
          className="
            flex h-11 w-11 items-center justify-center
            rounded-full bg-[#17221f] text-[#d9c9a6]
            transition-all duration-300
            hover:bg-[#2b4039] active:scale-90
          "
        >
          →
        </button>

        {/* Previous */}
        <button
          type="button"
          onClick={() => scroll(isFa ? 1 : -1)}
          aria-label={isFa ? "ویژگی قبلی" : "Previous feature"}
          className="
            flex h-11 w-11 items-center justify-center
            rounded-full border border-[#17221f]/15
            text-[#17221f] transition-all duration-300
            hover:border-[#17221f] hover:bg-[#17221f]
            hover:text-[#d9c9a6] active:scale-90
          "
        >
          ←
        </button>
      </div>

      {/* Carousel - Mobile & Tablet */}
      <div
        ref={sliderRef}
        dir={isFa ? "rtl" : "ltr"}
        className="
          flex gap-5 overflow-x-auto overflow-y-hidden
          scroll-smooth snap-x snap-mandatory pb-8
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          lg:hidden
        "
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.id ?? feature.title ?? index}
            feature={feature}
            index={index}
            isFa={isFa}
          />
        ))}
      </div>

      {/* Grid - Desktop: All Cards in One Row */}
      <div
        dir={isFa ? "rtl" : "ltr"}
        className="
          hidden lg:grid
          grid-flow-col auto-cols-fr
          items-stretch gap-5
        "
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.id ?? feature.title ?? index}
            feature={feature}
            index={index}
            isFa={isFa}
          />
        ))}
      </div>

      {/* Helper Text - Mobile & Tablet */}
      <p className="text-xs text-[#17221f]/40 lg:hidden">
        {isFa
          ? "برای مشاهده ویژگی‌های بیشتر از دکمه‌ها استفاده کنید."
          : "Use the arrows to explore more features."}
      </p>
    </div>
  );
}

function FeatureCard({ feature, index = 0, isFa }) {
  // Card Number
  const number = String(index + 1).padStart(2, "0");

  // Persian / English Number Conversion
  const displayNumber = isFa
    ? number.replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)])
    : number;

  return (
    <article
      dir={isFa ? "rtl" : "ltr"}
      className="
        group relative flex min-h-[250px] flex-col
        w-[270px] min-w-[270px] shrink-0 snap-start
        overflow-hidden border border-[#17221f]/10
        bg-white/70 p-6
        transition-all duration-500 ease-out
        hover:z-10 hover:scale-[1.04]
        hover:border-[#d9c9a6] hover:bg-white
        hover:shadow-[0_20px_45px_rgba(23,34,31,0.12)]
        sm:w-[290px] sm:min-w-[290px]
        lg:h-full lg:w-full lg:min-w-0
      "
    >
      {/* Background Decoration */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-16 -left-16
          h-40 w-40 rounded-full bg-[#d9c9a6]/0
          blur-3xl transition-all duration-700
          group-hover:bg-[#d9c9a6]/40
        "
      />

      <div className="relative flex h-full flex-col">
        {/* Number & Indicator */}
        <div className="mb-8 flex items-center justify-between">
          <span
            className="
              text-4xl font-light tracking-tighter
              text-[#d9c9a6] transition-all duration-500
              group-hover:text-[#17221f]
            "
          >
            {displayNumber}
          </span>

          <span
            className="
              h-2 w-2 rounded-full bg-[#d9c9a6]
              transition-all duration-500
              group-hover:scale-150
              group-hover:bg-[#17221f]
            "
          />
        </div>

        {/* Title */}
        <h3
          className="
            mb-3 text-lg font-bold text-[#17221f]
            transition-transform duration-500
            group-hover:translate-x-[-3px]
          "
        >
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-sm leading-8 text-[#17221f]/60">
          {feature.description}
        </p>

        {/* Bottom Accent */}
        <div className="mt-auto pt-7">
          <div
            className="
              h-px w-10 bg-[#d9c9a6]
              transition-all duration-500
              group-hover:w-full
            "
          />
        </div>
      </div>
    </article>
  );
}
