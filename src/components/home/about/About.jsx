"use client";

import { useRef, useState } from "react";
import { useParams } from "next/navigation";
import { getDictionary } from "@/lib/i18n/index";
import { motion, useReducedMotion } from "framer-motion";
import { useAboutAnimation } from "./useAboutAnimation";

export default function About() {
  const { locale } = useParams();
  const shouldReduceMotion = useReducedMotion();
  const dict = getDictionary(locale);
  const isFa = locale === "fa";

  const [aboutOpen, setAboutOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  const sectionRef = useRef(null);

  // GSAP Animation
  useAboutAnimation(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="about"
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className="
        relative
        flex min-h-[100svh] items-center
        bg-[#d9c9a6]
        px-4 py-10
        sm:px-8
        lg:py-12
      "
    >
      <div className="mx-auto flex flex-col w-full max-w-5xl items-center">
        {/* Section Heading */}
        <div className="mb-6">
          <motion.h2
            className="
  relative mb-4 mt-4
  text-center text-[28px] font-extrabold text-[#111]
  after:absolute after:-bottom-4 after:left-1/2
  after:h-[3px] after:w-32 after:-translate-x-1/2
  after:rounded-full after:bg-[#17221f]
  sm:text-3xl
  lg:text-[40px]
"
          >
            {isFa ? "درباره ما" : "About Us"}
          </motion.h2>
        </div>
        <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-5">
          {/* About Card */}
          <article
            className="
              about-card
              flex flex-col
              overflow-hidden
              rounded-2xl
              bg-white
              p-5
              text-[#17221f]
              shadow-sm
              sm:p-6
              lg:p-7
            "
          >
            {/* About Header */}
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold sm:text-2xl">
                {dict.about.title}
              </h2>

              <button
                type="button"
                onClick={() => setAboutOpen((prev) => !prev)}
                aria-expanded={aboutOpen}
                aria-label={aboutOpen ? "Close description" : "Read more"}
                className="
                  flex h-9 w-9 shrink-0 items-center justify-center
                  rounded-full border border-[#17221f]/15
                  text-xl transition-transform
                  lg:pointer-events-none
                "
              >
                <span
                  className={`transition-transform duration-300 ${
                    aboutOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </div>

            {/* Mobile Description */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
                aboutOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pt-3 text-sm leading-7 text-[#17221f]/75">
                  {dict.about.description}
                </p>
              </div>
            </div>

            {/* Desktop Description */}
            <p className="hidden pt-3 text-sm leading-7 text-[#17221f]/75 lg:block">
              {dict.about.description}
            </p>

            {/* About Image */}
            <div
              className="
                mt-4 flex flex-1
                items-center justify-center
                lg:mt-5
              "
            >
              <img
                src="/images/about/aboutImage.webp"
                alt={dict.about.imageAlt}
                className="
                  about-image
                  h-auto
                  max-h-[300px]
                  w-full
                  object-contain
                  sm:max-h-[340px]
                "
              />
            </div>
          </article>

          {/* Company Card */}
          <div
            className="
              company-card
              flex flex-col
              items-center justify-center
              gap-4
              rounded-2xl
              border border-[var(--color-sand)]
              bg-[#262b30]/95
              p-6
              text-center
              text-white
              shadow-sm
              sm:p-7
              lg:p-6
            "
          >
            {/* Company Logo */}
            <div className="flex w-full items-center justify-center">
              <img
                src="/images/logo/logo.webp"
                alt={dict.company.name}
                className="
                  h-auto
                  max-h-[100px]
                  max-w-[180px]
                  object-contain
                  sm:max-h-[115px]
                "
              />
            </div>

            {/* Company Description */}
            <div className="w-full">
              <button
                type="button"
                onClick={() => setCompanyOpen((prev) => !prev)}
                aria-expanded={companyOpen}
                className="
                  flex w-full items-center justify-center gap-2
                  text-base font-semibold
                  lg:pointer-events-none
                "
              >
                <span>{dict.company.name}</span>

                <span
                  className={`text-xl transition-transform duration-300 lg:hidden ${
                    companyOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>

              {/* Mobile Description */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 lg:hidden ${
                  companyOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="pt-3 text-sm leading-7 text-white/70">
                    {dict.about.companyDescription}
                  </p>
                </div>
              </div>

              {/* Desktop Description */}
              <p className="hidden pt-3 text-sm leading-7 text-white/70 lg:block">
                {dict.about.companyDescription}
              </p>
            </div>

            {/* Statistics */}
            <div
              className="
                grid w-full
                grid-cols-2
                gap-3
                rounded-2xl
                bg-[#4b4e52]
                p-3
              "
            >
              {dict.about.stats.map((item, index) => (
                <div
                  key={index}
                  className="
                    about-stat
                    flex min-h-[105px]
                    flex-col
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    border border-[var(--color-sand)]
                    px-2 py-4
                    text-[var(--color-sand)]
                  "
                >
                  <span className="text-2xl font-bold sm:text-3xl">
                    {item.value}
                  </span>

                  <span className="text-center text-xs leading-5 sm:text-sm">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
