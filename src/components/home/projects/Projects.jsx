"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";

import ProjectsSlider from "./components/ProjectsSlider";
import ProjectsIndicators from "./components/ProjectsIndicators";

const AUTOPLAY_MS = 5000;

export default function Projects() {
  const params = useParams();

  const locale = params?.locale === "en" ? "en" : "fa";
  const isRTL = locale === "fa";

  const dict = getDictionary(locale);
  const projects = dict.projects.items;

  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = projects.length;

  // Navigation
  const next = useCallback(() => {
    setCurrent((previous) => (previous + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setCurrent((previous) => (previous - 1 + total) % total);
  }, [total]);

  const goToSlide = useCallback((index) => {
    setCurrent(index);
  }, []);

  // Autoplay
  useEffect(() => {
    if (paused || total <= 1) return;

    const slideTimer = setTimeout(() => {
      setCurrent((previous) => (previous + 1) % total);
    }, AUTOPLAY_MS);

    return () => clearTimeout(slideTimer);
  }, [current, paused, total]);

  // Keyboard Navigation
  const handleKeyDown = useCallback(
    (event) => {
      if (event.key === "ArrowRight") {
        isRTL ? prev() : next();
      }

      if (event.key === "ArrowLeft") {
        isRTL ? next() : prev();
      }
    },
    [isRTL, next, prev],
  );

  // Empty State
  if (!projects.length) return null;

  return (
    <section
      id="projects"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      aria-label={dict.projects.title}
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
      <div className="relative mx-auto w-full max-w-5xl">
        {/* Section Title */}
        <div className="mb-6 text-center sm:mb-8 lg:mb-7">
          <h2 className="text-2xl font-black text-[#1a1226] sm:text-3xl md:text-4xl">
            {dict.projects.title}
          </h2>

          <span className="mx-auto mt-3 block h-[3px] w-20 rounded-full bg-[#a66a3f] md:w-28" />
        </div>

        {/* Slider */}
        <ProjectsSlider
          projects={projects}
          current={current}
          isRTL={isRTL}
          labels={{
            previous: dict.projects.previous,
            next: dict.projects.next,
          }}
          onPrevious={prev}
          onNext={next}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
          onKeyDown={handleKeyDown}
        />

        {/* Indicators */}
        <ProjectsIndicators
          projects={projects}
          current={current}
          total={total}
          locale={locale}
          paused={paused}
          labels={{
            showProject: dict.projects.showProject,
            counterSeparator: dict.projects.counterSeparator,
          }}
          onSelect={goToSlide}
        />
      </div>
    </section>
  );
}
