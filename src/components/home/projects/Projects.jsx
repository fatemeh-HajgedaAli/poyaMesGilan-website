"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

import { getDictionary } from "@/lib/i18n/index";
import { formatNumber } from "@/lib/utils/formatNumber";

const AUTOPLAY_MS = 5000;

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-5 w-5 md:h-6 md:w-6 ${
        direction === "left" ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Projects() {
  const params = useParams();

  const locale = params.locale === "en" ? "en" : "fa";
  const isRTL = locale === "fa";

  const t = getDictionary(locale);
  const projects = t.projects.items;

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const total = projects.length;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToSlide = (index) => {
    setCurrent(index);
  };

  // Autoplay and progress
  useEffect(() => {
    if (paused || total <= 1) {
      setProgress(0);
      return;
    }

    setProgress(0);

    const startTime = Date.now();

    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const percentage = Math.min((elapsed / AUTOPLAY_MS) * 100, 100);

      setProgress(percentage);
    }, 50);

    const slideTimer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(slideTimer);
    };
  }, [current, paused, total]);

  // Keyboard navigation
  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      isRTL ? prev() : next();
    }

    if (event.key === "ArrowLeft") {
      isRTL ? next() : prev();
    }
  };

  if (!projects.length) return null;

  return (
    <section
      id="projects"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      aria-label={t.projects.title}
      className="
        relative isolate
        flex min-h-[100svh] items-center
        overflow-hidden
        px-4 py-10
        sm:px-8
        md:px-10
        lg:px-12 lg:py-12
      "
      style={{
        backgroundColor: "#eee6d7",
        backgroundImage: `
          radial-gradient(
            ellipse at 10% 15%,
            rgba(184, 115, 51, 0.17),
            transparent 40%
          ),
          radial-gradient(
            ellipse at 90% 85%,
            rgba(91, 55, 89, 0.12),
            transparent 38%
          ),
          linear-gradient(
            135deg,
            #f2eadc 0%,
            #e7dac5 50%,
            #f3eadd 100%
          )
        `,
      }}
    >
      {/* Main Container */}
      <div className="relative mx-auto w-full max-w-5xl">
        {/* Section Title */}
        <div className="mb-6 text-center sm:mb-8 lg:mb-7">
          <h2 className="text-2xl font-black text-[#1a1226] sm:text-3xl md:text-4xl">
            {t.projects.title}
          </h2>

          <span className="mx-auto mt-3 block h-[3px] w-20 rounded-full bg-[#a66a3f] md:w-28" />
        </div>

        {/* Slider */}
        <div
          dir="ltr"
          className="
            relative mx-auto
            flex w-full items-center justify-center
          "
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
          onKeyDown={handleKeyDown}
        >
          {/* Previous Button */}
          <button
            type="button"
            onClick={prev}
            aria-label={t.projects.previous}
            className="
              absolute left-2 z-20
              flex h-9 w-9 items-center justify-center
              rounded-full
              bg-[#1a1226] text-white
              shadow-xl
              transition-all duration-300
              hover:scale-110 hover:bg-[#352344]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#1a1226]
              sm:h-11 sm:w-11
              lg:-left-5 lg:h-12 lg:w-12
            "
          >
            <ArrowIcon direction="left" />
          </button>

          {/* Slides Container */}
          <div
            className="
            relative
            h-[280px] w-full
            overflow-hidden
            rounded-2xl
            bg-black shadow-xl
            sm:h-[380px]
            md:h-[430px]
            lg:h-[460px]
            lg:w-[94%]
            lg:rounded-3xl
          "
          >
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`
                  absolute inset-0
                  transition-all duration-700 ease-in-out
                  ${
                    index === current
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-[1.03] opacity-0"
                  }
                `}
                aria-hidden={index !== current}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 1100px"
                  priority={index === 0}
                  className="object-cover"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                {/* Project Information */}
                <div
                  dir={isRTL ? "rtl" : "ltr"}
                  className="
                    absolute inset-x-0 bottom-0
                    px-5 pb-7
                    text-center
                    sm:px-8 sm:pb-9
                    md:px-10 md:pb-11
                    lg:px-12 lg:pb-12
                  "
                >
                  <h3 className="text-xl font-black text-[#f1e3cc] sm:text-2xl md:text-4xl lg:text-5xl">
                    {project.title}
                  </h3>

                  <p className="mx-auto mt-2 max-w-2xl text-xs leading-6 text-white/85 sm:mt-3 sm:text-sm sm:leading-7 md:text-base lg:text-lg">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={next}
            aria-label={t.projects.next}
            className="
              absolute right-2 z-20
              flex h-9 w-9 items-center justify-center
              rounded-full
              bg-[#1a1226] text-white
              shadow-xl
              transition-all duration-300
              hover:scale-110 hover:bg-[#352344]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#1a1226]
              sm:h-11 sm:w-11
              lg:-right-5 lg:h-12 lg:w-12
            "
          >
            <ArrowIcon direction="right" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div
          className="mx-auto mt-5 flex items-center justify-center gap-3"
          dir="ltr"
        >
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`${t.projects.showProject} ${formatNumber(
                index + 1,
                locale,
              )}`}
              aria-current={index === current ? "true" : undefined}
              className={`
                h-2 rounded-full
                transition-all duration-500
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#1a1226]
                ${
                  index === current
                    ? "w-10 bg-[#1a1226]"
                    : "w-2 bg-gray-400 hover:bg-gray-600"
                }
              `}
            />
          ))}
        </div>

        {/* Progress Bar */}
        {total > 1 && (
          <div className="mx-auto mt-4 h-1 max-w-[160px] overflow-hidden rounded-full bg-gray-300">
            <div
              className="
                h-full rounded-full
                bg-[#1a1226]
                transition-[width] duration-100 ease-linear
              "
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* Slide Counter */}
        <p
          dir="ltr"
          className="mt-3 text-center text-xs font-medium tracking-widest text-gray-500"
        >
          {formatNumber(current + 1, locale)} {t.projects.counterSeparator} /{" "}
          {formatNumber(total, locale)}
        </p>
      </div>
    </section>
  );
}
