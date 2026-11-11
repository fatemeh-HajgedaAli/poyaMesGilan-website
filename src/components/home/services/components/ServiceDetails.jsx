"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import FeatureCarousel from "@/components/home/services/components/FeatureCarousel";

const ease = [0.22, 1, 0.36, 1];

const revealUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease },
  },
};

const revealRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease },
  },
};

const revealLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13 },
  },
};

export default function ServiceDetails({ service, locale }) {
  const isFa = locale === "fa";
  const shouldReduceMotion = useReducedMotion();

  const animationProps = (variants) => ({
    variants: shouldReduceMotion ? {} : variants,
    initial: shouldReduceMotion ? false : "hidden",
    whileInView: "visible",
    viewport: { once: true, amount: 0.2 },
  });

  const textReveal = isFa ? revealRight : revealLeft;
  const imageReveal = isFa ? revealLeft : revealRight;

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen overflow-hidden bg-[#f8f8f6] text-[#111c20]"
    >
      {/* ================= HERO ================= */}
      <section className="relative isolate overflow-hidden bg-[#07151a]
       px-5 pb-24 pt-32 text-white sm:px-10 sm:pb-32 sm:pt-40 lg:px-16">
        {/* Ambient lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-[#b87333]/15 blur-[120px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#f3d9a8]/10 blur-[120px]"
        />

        {/* Dot pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1.5px)",
            backgroundSize: "26px 26px",
            maskImage:
              "linear-gradient(to bottom, transparent, black 45%, transparent)",
          }}
        />

        {/* Watermark */}
        <span
          aria-hidden="true"
          dir="ltr"
          className="pointer-events-none absolute inset-x-0 top-24
           -z-10 select-none text-center text-[15vw]
            font-black leading-none text-transparent opacity-[0.19]"
          style={{ WebkitTextStroke: "1px #d49a5c" }}
        >
          POYA MES GILAN
        </span>

        <div className="relative mx-auto max-w-6xl">
          {/* Breadcrumb */}
          <motion.div {...animationProps(revealUp)}>
            <nav
              aria-label={isFa ? "مسیر صفحه" : "Breadcrumb"}
              className="mb-12 flex flex-wrap items-center gap-3 text-xs font-light text-white/55 sm:text-sm"
            >
              {/* Home */}
              <Link
                href={`/${locale}`}
                className="transition-colors duration-300 hover:text-[#f3d9a8]"
              >
                {isFa ? "صفحه اصلی" : "Home"}
              </Link>

              <span aria-hidden="true" className="text-[#c98a4b]/60">
                /
              </span>

              {/* Services */}
              <a
                href={`/${locale}#services`}
                className="transition-colors duration-300 hover:text-[#f3d9a8]"
              >
                {isFa ? "خدمات" : "Services"}
              </a>
              <span aria-hidden="true" className="text-[#c98a4b]/60">
                /
              </span>

              {/* Current Service */}
              <span aria-current="page" className="font-medium text-[#f3d9a8]">
                {service.title}
              </span>
            </nav>
          </motion.div>

          <motion.div
            className="max-w-4xl"
            {...animationProps(staggerContainer)}
          >
            {/* Eyebrow */}
            <motion.div
              variants={shouldReduceMotion ? {} : revealUp}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#c98a4b]/30 bg-white/[0.04] px-5 py-2.5 backdrop-blur-xl"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#c98a4b] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#d49a5c]" />
              </span>

              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#f3d9a8] sm:text-xs">
                {isFa ? "خدمات تخصصی پویا مس گیلان" : "POYA MES GILAN SERVICES"}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={shouldReduceMotion ? {} : revealUp}
              className="max-w-4xl text-3xl font-black leading-[1.7] tracking-tight text-white sm:text-5xl sm:leading-[1.5] lg:text-7xl"
            >
              {service.title}
            </motion.h1>

            {/* Copper divider */}
            <motion.div
              variants={shouldReduceMotion ? {} : revealUp}
              aria-hidden="true"
              className="mt-8 flex items-center"
            >
              <span className="h-3 w-3 rounded-full border-2 border-[#d49a5c] bg-[#07151a]" />
              <span className="h-px w-28 bg-gradient-to-r from-[#d49a5c] via-[#f3d9a8] to-transparent sm:w-44" />
            </motion.div>

            {/* Subtitle */}
            <motion.p
              variants={shouldReduceMotion ? {} : revealUp}
              className="mt-8 max-w-2xl text-sm font-light leading-9 text-white/65 sm:text-base sm:leading-10"
            >
              {service.detail.subtitle}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}
      <section className="relative isolate overflow-hidden px-5 py-24 sm:px-10 md:py-32 lg:px-16">
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-48 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-[#c98a4b]/10 blur-[120px]"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-20 lg:grid-cols-2 lg:gap-28">
          {/* Text */}
          <motion.div {...animationProps(textReveal)}>
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-[#b87333]" />

              <span className="text-[11px] font-semibold tracking-[0.25em] text-[#a58b60] sm:text-xs">
                {isFa ? "معرفی خدمات" : "SERVICE OVERVIEW"}
              </span>
            </div>

            <h2 className="mt-7 text-2xl font-black leading-[1.9] text-[#111c20] sm:text-3xl lg:text-4xl">
              {service.detail.subtitle}
            </h2>

            <div className="mt-7 flex items-center gap-2" aria-hidden="true">
              <span className="h-1 w-16 rounded-full bg-[#b87333]" />
              <span className="h-1 w-5 rounded-full bg-[#b87333]/40" />
              <span className="h-1 w-2 rounded-full bg-[#b87333]/20" />
            </div>

            <p className="mt-9 max-w-xl text-sm font-light leading-9 text-[#647174] sm:text-base sm:leading-10">
              {service.detail.description}
            </p>

            {/* Brand signature */}
            <div className="mt-12 flex items-center gap-4">
              <div>
                <p className="text-sm font-bold text-[#111c20]">
                  POYA MES GILAN
                </p>

                <p className="mt-1 text-[10px] font-light tracking-wider text-[#899496]">
                  {isFa
                    ? "مهندسی، اجرا و توسعه"
                    : "ENGINEERING, EXECUTION & DEVELOPMENT"}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            {...animationProps(imageReveal)}
            className="relative mx-auto w-full max-w-[430px] px-5 py-5 sm:px-8 sm:py-8"
          >
            {/* Multiple frames */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-t-[999px] rounded-b-[36px] border border-[#b87333]/60"
            />

            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-t-[999px] rounded-b-[48px] border border-[#b87333]/25"
            />

            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-t-[999px] rounded-b-[58px] border border-[#b87333]/10"
            />

            {/* Image container */}
            <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-[#07151a] shadow-[0_40px_90px_rgba(7,21,26,0.22)]">
              {service.image ? (
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#263d40] via-[#07151a] to-[#b87333]/40" />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07151a]/90 via-[#07151a]/10 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-7 text-center">
                <span className="text-[10px] font-medium tracking-[0.35em] text-[#f3d9a8]">
                  POYA MES GILAN
                </span>

                <span className="mx-auto mt-3 block h-px w-10 bg-[#d49a5c]/70" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="relative isolate overflow-hidden px-5 pb-28 pt-8 sm:px-10 md:pb-36 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-40 top-1/2 -z-10 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-[#b87333]/10 blur-[110px]"
        />

        <div className="mx-auto max-w-6xl">
          <motion.div
            {...animationProps(revealUp)}
            className="mb-14 flex flex-col items-center text-center"
          >
            <span className="text-[11px] font-semibold tracking-[0.3em] text-[#b87333] sm:text-xs">
              {isFa ? "توانمندی‌های ما" : "OUR CAPABILITIES"}
            </span>

            <h2 className="mt-5 text-2xl font-black text-[#111c20] sm:text-3xl lg:text-4xl">
              {isFa ? "ویژگی‌ها و مزایای خدمات" : "Features & Benefits"}
            </h2>

            <p className="mt-4 max-w-xl text-xs font-light leading-7 text-[#879194] sm:text-sm">
              {isFa
                ? "نگاهی به مزیت‌ها و توانمندی‌هایی که کیفیت اجرای خدمات ما را شکل می‌دهند."
                : "Explore the capabilities and advantages that define the quality of our services."}
            </p>

            <div className="mt-7 flex items-center gap-2" aria-hidden="true">
              <span className="h-px w-10 bg-[#b87333]/30" />
              <span className="h-2 w-2 rotate-45 border border-[#b87333] bg-[#f8f8f6]" />
              <span className="h-px w-10 bg-[#b87333]/30" />
            </div>
          </motion.div>

          <motion.div {...animationProps(revealUp)}>
            <FeatureCarousel features={service.detail.features} isFa={isFa} />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
