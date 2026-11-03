"use client";

import { useRef } from "react";

export default function FeatureCarousel({ features, isFa }) {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {/* Navigation */}
      <div className="mb-7 flex items-center justify-between">
        <span className="text-xs tracking-widest text-[#17221f]/45">
          {String(features.length).padStart(2, "0")}{" "}
          {isFa ? "ویژگی" : "FEATURES"}
        </span>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Next feature"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#17221f] text-[#d9c9a6] transition-all duration-300 hover:bg-[#2b4039] active:scale-90"
          >
            →
          </button>
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Previous feature"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#17221f]/15 text-[#17221f] transition-all duration-300 hover:border-[#17221f] hover:bg-[#17221f] hover:text-[#d9c9a6] active:scale-90"
          >
            ←
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div
        ref={sliderRef}
        dir={isFa ? "rtl" : "ltr"}
        className="flex gap-5 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {features.map((feature, index) => (
          <article
            key={feature.title}
            dir={isFa ? "rtl" : "ltr"}
            className="group relative min-h-[250px] w-[270px] min-w-[270px] shrink-0 snap-start overflow-hidden border border-[#17221f]/10 bg-white/70 p-6 transition-all duration-500 ease-out hover:z-10 hover:scale-[1.04] hover:border-[#d9c9a6] hover:bg-white hover:shadow-[0_20px_45px_rgba(23,34,31,0.12)] sm:w-[290px] sm:min-w-[290px]"
          >
            {/* Background decoration */}
            <span className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-[#d9c9a6]/0 blur-3xl transition-all duration-700 group-hover:bg-[#d9c9a6]/40" />

            <div className="relative flex h-full flex-col">
              <div className="mb-8 flex items-center justify-between">
                <span className="text-4xl font-light tracking-tighter text-[#d9c9a6] transition-all duration-500 group-hover:text-[#17221f]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="h-2 w-2 rounded-full bg-[#d9c9a6] transition-all duration-500 group-hover:scale-150 group-hover:bg-[#17221f]" />
              </div>

              <h3 className="mb-3 text-lg font-bold text-[#17221f] transition-transform duration-500 group-hover:translate-x-[-3px]">
                {feature.title}
              </h3>

              <p className="text-sm leading-8 text-[#17221f]/60">
                {feature.description}
              </p>

              <div className="mt-auto pt-7">
                <div className="h-px w-10 bg-[#d9c9a6] transition-all duration-500 group-hover:w-full" />
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs text-[#17221f]/40">
        {isFa
          ? "برای مشاهده ویژگی‌های بیشتر از دکمه‌ها استفاده کنید."
          : "Use the arrows to explore more features."}
      </p>
    </div>
  );
}
