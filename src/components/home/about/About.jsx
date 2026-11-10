"use client";

import { useRef, useState } from "react";
import { useParams } from "next/navigation";
import { getDictionary } from "@/lib/i18n/index";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export default function About() {
  const { locale } = useParams();
  const dict = getDictionary(locale);

  const isFa = locale === "fa";
  const shouldReduceMotion = useReducedMotion();

  const [aboutOpen, setAboutOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // حرکات ظریف‌تر برای حفظ موقعیت مرکزی کارت‌ها
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.94, 1, 1.03],
  );

  const aboutY = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -10]);

  const companyY = useTransform(scrollYProgress, [0, 0.5, 1], [25, 0, -12]);

  const statsY = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -10]);

  const scrollStyle = (value) => ({
    y: shouldReduceMotion ? 0 : value,
  });

  const viewportSettings = {
    once: true,
    amount: 0.2,
  };

  const statsContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const statVariants = {
    hidden: {
      opacity: 0,
      scale: 0.92,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const contentVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      y: -8,
    },
    visible: {
      opacity: 1,
      height: "auto",
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      height: 0,
      y: -8,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.25,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      dir={isFa ? "rtl" : "ltr"}
      className="
        flex min-h-[100svh] items-center
        overflow-hidden
        bg-[#d9c9a6]
        px-4 py-10
        sm:px-8
        lg:py-12
      "
    >
      <div className="mx-auto flex w-full max-w-5xl items-center">
        <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-5">
          {/* About Card */}
          <motion.article
            style={scrollStyle(aboutY)}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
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
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold sm:text-2xl">
                {dict.about.title}
              </h2>

              <button
                type="button"
                onClick={() => setAboutOpen((prev) => !prev)}
                aria-expanded={aboutOpen}
                className="
                  flex h-9 w-9 shrink-0 items-center justify-center
                  rounded-full border border-[#17221f]/15
                  text-xl transition-transform
                  lg:pointer-events-none
                "
                aria-label={aboutOpen ? "Close description" : "Read more"}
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

            <AnimatePresence initial={false}>
              {(aboutOpen || undefined) && (
                <motion.div
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="overflow-hidden lg:hidden"
                >
                  <p className="pt-3 text-sm leading-7 text-[#17221f]/75">
                    {dict.about.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="hidden pt-3 text-sm leading-7 text-[#17221f]/75 lg:block">
              {dict.about.description}
            </p>

            <motion.div
              style={{
                scale: shouldReduceMotion ? 1 : imageScale,
              }}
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
                  h-auto
                  max-h-[300px]
                  w-full
                  object-contain
                  sm:max-h-[340px]
                "
              />
            </motion.div>
          </motion.article>

          {/* Company Card */}
          <motion.div
            style={scrollStyle(companyY)}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.7,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              flex flex-col
              items-center justify-center
              gap-4
              rounded-2xl
              border border-[var(--color-sand)]
              bg-[#17221f]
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

              <AnimatePresence initial={false}>
                {(companyOpen || undefined) && (
                  <motion.div
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="overflow-hidden lg:hidden"
                  >
                    <p className="pt-3 text-sm leading-7 text-white/70">
                      {dict.about.companyDescription}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="hidden pt-3 text-sm leading-7 text-white/70 lg:block">
                {dict.about.companyDescription}
              </p>
            </div>

            {/* Statistics */}
            <motion.div
              style={scrollStyle(statsY)}
              variants={statsContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportSettings}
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
                <motion.div
                  key={index}
                  variants={statVariants}
                  className="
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
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
