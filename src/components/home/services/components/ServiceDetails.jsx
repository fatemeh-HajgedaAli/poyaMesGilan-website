"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import FeatureCarousel from "@/components/home/services/components/FeatureCarousel";

const revealUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const revealRight = {
  hidden: {
    opacity: 0,
    x: 45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const revealLeft = {
  hidden: {
    opacity: 0,
    x: -45,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export default function ServiceDetails({ service, locale }) {
  const isFa = locale === "fa";
  const shouldReduceMotion = useReducedMotion();

  const animationProps = (variants) => ({
    variants: shouldReduceMotion ? {} : variants,
    initial: shouldReduceMotion ? false : "hidden",
    whileInView: "visible",
    viewport: {
      once: true,
      amount: 0.2,
    },
  });

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen overflow-hidden bg-[#efe6d3] text-[var(--foreground)]"
    >
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[var(--color-dark)] px-5 pb-14 pt-28 text-white sm:px-8 sm:pb-16 sm:pt-32 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_10%,rgba(217,201,166,0.16),transparent_35%),radial-gradient(ellipse_at_10%_90%,rgba(217,201,166,0.10),transparent_35%),linear-gradient(135deg,#17221f,#1c2229_55%,#121b18)]" />

        <div className="absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(rgba(217,201,166,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(217,201,166,0.5)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[var(--color-sand)]/10 blur-[100px]" />

        <div className="absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[var(--color-sand)]/10 blur-[100px]" />

        <div className="relative mx-auto w-full max-w-5xl">
          <motion.div {...animationProps(revealUp)}>
            <Link
              href={`/${locale}`}
              className="mb-6 inline-flex items-center gap-3 text-xs text-[var(--color-sand)]/70 transition hover:text-white sm:text-sm"
            >
              <span>{isFa ? "صفحه اصلی" : "Home"}</span>
              <span className="text-[var(--color-sand)]/40">/</span>
              <span>{isFa ? "خدمات" : "Services"}</span>
            </Link>
          </motion.div>

          <motion.div
            className="max-w-3xl"
            {...animationProps(staggerContainer)}
          >
            <motion.span
              variants={shouldReduceMotion ? {} : revealUp}
              className="mb-4 inline-flex items-center gap-3 rounded-full border border-[var(--color-sand)]/25 bg-white/[0.04] px-4 py-2 text-[11px] tracking-widest text-[var(--color-sand)] backdrop-blur-md sm:text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sand)]" />
              {isFa ? "خدمات تخصصی" : "OUR SERVICES"}
            </motion.span>

            <motion.h1
              variants={shouldReduceMotion ? {} : revealUp}
              className="mb-4 text-3xl font-extrabold leading-[1.6] tracking-tight sm:text-4xl lg:text-5xl"
            >
              {service.title}
            </motion.h1>

            <motion.p
              variants={shouldReduceMotion ? {} : revealUp}
              className="max-w-2xl text-sm leading-8 text-white/65 sm:text-base sm:leading-9"
            >
              {service.detail.subtitle}
            </motion.p>

            <motion.div
              variants={shouldReduceMotion ? {} : revealUp}
              className="mt-6 h-px w-24 bg-gradient-to-r from-[var(--color-sand)] to-transparent"
            />
          </motion.div>
        </div>

        {/* Decorative Circle */}
        <div className="pointer-events-none absolute -bottom-28 -left-16 hidden h-64 w-64 rounded-full border border-[var(--color-sand)]/10 lg:block">
          <div className="absolute inset-7 rounded-full border border-[var(--color-sand)]/10" />
          <div className="absolute inset-14 rounded-full border border-[var(--color-sand)]/10" />
        </div>
      </section>

      {/* Introduction */}
      <section
        className="
          relative isolate overflow-hidden
          bg-[linear-gradient(135deg,#ffffff_0%,#efe6d3_55%,#f8f7f3_100%)]
          px-5 py-12 sm:px-8 sm:py-8 lg:px-12
        "
      >
        <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-72 w-72 rounded-full bg-[var(--color-sand)]/20 blur-[90px]" />

        <div className="mx-auto grid w-full max-w-5xl items-center gap-7 lg:grid-cols-2 lg:gap-10">
          {/* Introduction Text */}
          <motion.div {...animationProps(isFa ? revealRight : revealLeft)}>
            <span className="mb-3 flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[var(--color-dark-2)] sm:text-xs">
              <span className="h-px w-8 bg-[var(--color-sand)]" />
              {isFa ? "معرفی خدمات" : "INTRODUCTION"}
            </span>

            <h2 className="mb-4 text-xl font-extrabold leading-[1.8] text-[var(--color-dark)] sm:text-2xl lg:text-[27px]">
              {service.detail.subtitle}
            </h2>

            <p className="max-w-xl text-[13px] leading-8 text-[var(--color-dark)]/65 sm:text-sm sm:leading-9">
              {service.detail.description}
            </p>
          </motion.div>

          {/* Service Image */}
          <motion.div
            {...animationProps(isFa ? revealLeft : revealRight)}
            className="group relative h-[250px] overflow-hidden rounded-2xl border border-[var(--color-sand)]/60 bg-[var(--color-sand-light)] shadow-[0_18px_45px_rgba(23,34,31,0.12)] sm:h-[300px] lg:h-[320px]"
          >
            {service.image && (
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark)]/70 via-[var(--color-dark)]/5 to-transparent" />

            <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/20" />

            <span className="absolute bottom-5 left-5 text-[10px] font-semibold tracking-[0.25em] text-white/80 sm:text-xs">
              POYA MES GILAN
            </span>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="relative isolate overflow-hidden bg-[var(--color-sand-light)] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(217,201,166,0.25),transparent_40%),linear-gradient(180deg,#efe6d3,#ffffff)]" />

        <div className="mx-auto w-full max-w-5xl">
          <motion.div {...animationProps(revealUp)} className="mb-7 max-w-2xl">
            <span className="mb-3 flex items-center gap-3 text-[11px] font-bold tracking-[0.2em] text-[var(--color-dark-2)] sm:text-xs">
              <span className="h-px w-8 bg-[var(--color-sand)]" />
              {isFa ? "توانمندی‌های ما" : "OUR CAPABILITIES"}
            </span>

            <h2 className="text-xl font-extrabold leading-relaxed text-[var(--color-dark)] sm:text-2xl lg:text-[27px]">
              {isFa ? "ویژگی‌ها و مزایای خدمات" : "Features & Benefits"}
            </h2>
          </motion.div>

          <motion.div
            {...animationProps(revealUp)}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <FeatureCarousel features={service.detail.features} isFa={isFa} />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
