"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowDown } from "lucide-react";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";
import useHeroAnimation from "./useHeroAnimation";

const HERO_IMAGE = "/images/hero/hero.jpg";

export default function Hero() {
  const { locale } = useParams();
  const dict = getDictionary(locale);

  const isFa = locale === "fa";

  const titleImage = isFa
    ? "/images/hero/heroTitle-fa.webp"
    : "/images/hero/heroTitle-en.svg";

  // Animation refs
  const heroRef = useRef(null);
  const sectionRef = useRef(null);

  const mediaRef = useRef(null);
  const imageRef = useRef(null);

  const titleRef = useRef(null);
  const copyRef = useRef(null);
  const buttonsRef = useRef(null);
  const scrollHintRef = useRef(null);

  useHeroAnimation({
    heroRef,
    sectionRef,
    mediaRef,
    imageRef,
    titleRef,
    copyRef,
    buttonsRef,
    scrollHintRef,
    isFa,
  });

  return (
    <div ref={heroRef}>
      <section
        ref={sectionRef}
        dir={isFa ? "rtl" : "ltr"}
        className="
    relative h-[200svh] lg:h-[220svh]
    motion-reduce:h-auto
  "
      >
        <div
          className="
            sticky top-0 h-[100svh]
            min-h-[600px] overflow-hidden
            bg-foreground text-white
            motion-reduce:static
            motion-reduce:h-auto
            motion-reduce:min-h-[650px]
          "
        >
          {/* Background image reveal */}

          <div
            ref={mediaRef}
            className="
              absolute inset-0 z-0
              overflow-hidden
              will-change-[clip-path]
            "
          >
            <div
              ref={imageRef}
              className="
                absolute inset-0
                bg-cover bg-no-repeat
                bg-[position:62%_center]
                sm:bg-center
                will-change-transform
              "
              style={{
                backgroundImage: `
                  linear-gradient(
                    to bottom,
                    rgba(28, 34, 41, 0.78) 0%,
                    rgba(23, 34, 31, 0.60) 35%,
                    rgba(58, 61, 58, 0.48) 65%,
                    rgba(23, 34, 31, 0.72) 100%
                  ),
                  url('${HERO_IMAGE}')
                `,
              }}
            />
          </div>
          {/* Main content */}

          <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center sm:px-8">
            {/* Original title */}

            <div
              ref={titleRef}
              className="flex w-full flex-col items-center will-change-transform"
            >
              <img
                key={locale}
                src={titleImage}
                alt={dict.company.name}
                className="w-full max-w-[300px] object-contain sm:max-w-[550px] md:max-w-[650px] lg:max-w-[720px]"
              />
            </div>

            {/* Description */}

            <p
              ref={copyRef}
              className="mt-6 max-w-2xl text-base font-bold leading-relaxed text-white sm:mt-9 sm:text-xl md:text-2xl"
            >
              {dict.hero.description}
            </p>

            {/* CTA */}

            <div
              ref={buttonsRef}
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href="#contact"
                className="rounded-full bg-[#17221f] px-7 py-3 text-sm text-white transition-colors duration-300 hover:bg-[#253d38] sm:text-base"
              >
                {dict.hero.consultation}
              </a>

              <a
                href="#services"
                className="group flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm !text-[#17221f] transition-colors duration-300 hover:bg-[#efe6d3] sm:text-base"
              >
                {dict.hero.cooperation}

                <span className="transition-transform duration-300 group-hover:-translate-x-1">
                  {isFa ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
                </span>
              </a>
            </div>
          </div>

          {/* Scroll indicator */}

          <div
            ref={scrollHintRef}
            className="
              absolute bottom-6 left-1/2 z-20
              flex -translate-x-1/2
              items-center gap-2
              whitespace-nowrap
              text-[10px] tracking-[0.18em]
              text-white/80
              sm:text-xs
            "
          >
            <ArrowDown size={15} />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>
      </section>
    </div>
  );
}
