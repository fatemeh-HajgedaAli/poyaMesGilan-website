"use client";

import { useRef } from "react";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export default function About() {
  const { locale } = useParams();

  const dict = getDictionary(locale);
  const isFa = locale === "fa";
  const shouldReduceMotion = useReducedMotion();

  // -------------------------------------
  // Scroll Animation
  // -------------------------------------

  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.88, 1, 1.06],
  );

  const aboutY = useTransform(scrollYProgress, [0, 0.5, 1], [55, 0, -25]);

  const companyY = useTransform(scrollYProgress, [0, 0.5, 1], [75, 0, -35]);

  const statsY = useTransform(scrollYProgress, [0, 0.5, 1], [90, 0, -25]);

  // -------------------------------------
  // Stats Animation
  // -------------------------------------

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

  const viewportSettings = {
    once: true,
    amount: 0.2,
  };

  // -------------------------------------
  // Reduced Motion
  // -------------------------------------

  const scrollStyle = (value) => ({
    y: shouldReduceMotion ? 0 : value,
  });

  // -------------------------------------
  // Render
  // -------------------------------------

  return (
    <section
      ref={sectionRef}
      id="about"
      dir={isFa ? "rtl" : "ltr"}
      className="overflow-hidden bg-[#d9c9a6] px-4 py-16 sm:px-8 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
        {/* About Card */}

        <motion.article
          style={scrollStyle(aboutY)}
          className="flex flex-col overflow-hidden rounded-2xl bg-white p-6 text-[#17221f] sm:p-8"
        >
          <motion.h2
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.7 }}
            className="mb-4 font-serif text-3xl italic text-[#17221f]/80"
          >
            {dict.about.title}
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportSettings}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-sm leading-8 text-[#17221f]/80 sm:text-base"
          >
            {dict.about.description}
          </motion.p>

          {/* Image */}

          <motion.div
            style={{
              scale: shouldReduceMotion ? 1 : imageScale,
            }}
            className="mt-6 flex flex-1 items-end justify-center"
          >
            <img
              src="/images/aboutImage.webp"
              alt={dict.about.imageAlt}
              className="h-auto max-h-[360px] w-full object-contain"
            />
          </motion.div>
        </motion.article>

        {/* Company Intro + Stats */}

        <div className="flex flex-col gap-4">
          {/* Company Card */}

          <motion.article
            style={scrollStyle(companyY)}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportSettings}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-[var(--color-sand)] bg-[#17221f] p-8 text-center text-white"
          >
            <motion.img
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportSettings}
              transition={{ duration: 0.7, delay: 0.15 }}
              src="/images/logo.webp"
              alt={dict.company.name}
              className="h-14 w-auto"
            />

            <p className="max-w-xs text-sm leading-8 text-white/90 sm:text-base">
              {dict.about.companyDescription}
            </p>
          </motion.article>

          {/* Statistics */}

          <motion.div
            style={scrollStyle(statsY)}
            variants={statsContainer}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={viewportSettings}
            className="grid flex-1 grid-cols-2 gap-3 rounded-2xl bg-[#4b4e52] p-3"
          >
            {dict.about.stats.map((item) => (
              <motion.div
                key={item.label}
                variants={shouldReduceMotion ? {} : statVariants}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: -5,
                        transition: { duration: 0.2 },
                      }
                }
                className="flex min-h-[110px] flex-col items-center justify-center gap-1 rounded-xl border border-[var(--color-sand)] text-[var(--color-sand)]"
              >
                <span className="text-2xl font-bold" dir="ltr">
                  {item.value}
                </span>

                <span className="text-center text-sm text-[var(--color-sand)]">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
