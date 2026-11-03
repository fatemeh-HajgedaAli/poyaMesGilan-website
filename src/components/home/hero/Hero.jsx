"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";
// -------------------------------------
// Animation Variants
// -------------------------------------

const titleVariants = {
  hidden: {
    opacity: 0,
    y: 70,
    scale: 0.88,
    filter: "blur(16px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const descriptionVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: "easeOut",
      delay: 0.25,
    },
  },
};

const buttonsVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
      delay: 0.5,
    },
  },
};

const arrowVariants = {
  rest: { x: 0 },
  hover: { x: -5 },
};

// -------------------------------------
// Hero
// -------------------------------------

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const { locale } = useParams();
  const dict = getDictionary(locale);

  const isFa = locale === "fa";

  const titleImage = isFa
    ? "/images/heroTitle-fa.webp"
    : "/images/heroTitle-en.svg";

  const motionVariants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : undefined;

  return (
    <MotionConfig reducedMotion="user">
      {/*
        Mobile: height is based on content (no fixed 100svh),
        so there is no big empty space under the buttons.
        sm and up: same as before (full screen hero).
      */}
      <section
        dir={isFa ? "rtl" : "ltr"}
        className="
          hero-gradient relative flex
          items-center justify-center
          overflow-hidden px-5 text-center text-white
          min-h-[520px] pt-28 pb-14
          sm:min-h-[650px] sm:h-[100svh] sm:max-h-[850px] sm:pt-20 sm:pb-0
        "
      >
        {/* Background Image */}

        <div
          className="
            absolute inset-0 z-0
            bg-cover bg-no-repeat
            bg-[position:62%_center]
            sm:bg-center
          "
          style={{
            backgroundImage: `
              linear-gradient(
                to bottom,
                rgba(28, 34, 41, 0.82) 0%,
                rgba(23, 34, 31, 0.68) 30%,
                rgba(58, 61, 58, 0.55) 55%,
                rgba(168, 156, 130, 0.48) 78%,
                rgba(217, 201, 166, 0.65) 100%
              ),
              url('/images/heroImage.webp')
            `,
          }}
        />

        {/* Hero Content */}

        <div
          className="
            relative z-10 mx-auto flex w-full max-w-4xl mb-14
            translate-y-0 sm:-translate-y-12 lg:-translate-y-14
            flex-col items-center gap-4 sm:gap-5
          "
        >
          {/* Title Image */}

          <motion.img
            key={locale}
            src={titleImage}
            alt={dict.company.name}
            initial="hidden"
            animate="visible"
            variants={motionVariants || titleVariants}
            className="w-full max-w-[300px] object-contain sm:max-w-[650px]"
          />

          {/* Description */}

          <motion.p
            initial="hidden"
            animate="visible"
            variants={motionVariants || descriptionVariants}
            className="-mt-2 text-lg font-bold leading-relaxed text-white sm:-mt-12 sm:text-2xl md:-mt-16 md:text-3xl"
          >
            {dict.hero.description}
          </motion.p>

          {/* Buttons */}

          <motion.div
            initial="hidden"
            animate="visible"
            variants={motionVariants || buttonsVariants}
            className="mt-2 flex flex-wrap justify-center gap-3 sm:mt-4"
          >
            <motion.a
              href="#contact"
              whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.03 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
              className="rounded-full bg-[#17221f] px-7 py-3 text-white transition-colors hover:bg-[#253d38]"
            >
              {dict.hero.consultation}
            </motion.a>

            <motion.a
              href="#services"
              initial="rest"
              whileHover="hover"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              className="flex items-center gap-2 rounded-full bg-white px-7 py-3 !text-[#17221f] transition-colors hover:bg-[#efe6d3]"
            >
              {dict.hero.cooperation}

              <motion.span
                variants={arrowVariants}
                transition={{ duration: 0.2 }}
              >
                {isFa ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
              </motion.span>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
