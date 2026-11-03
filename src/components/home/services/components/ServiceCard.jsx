"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import { cardVariants, iconVariants } from "../animations";

export default function ServiceCard({
  item,
  detailsLabel,
  shouldReduceMotion,
}) {
  return (
    <motion.article
      variants={shouldReduceMotion ? {} : cardVariants}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -12,
              transition: {
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              },
            }
      }
      className="group relative flex flex-col gap-4"
    >
      {/* Main Card */}
      <div
        className="
          relative isolate flex min-h-[440px] flex-col items-center
          overflow-hidden rounded-[24px]
          border border-white/[0.08]
          bg-gradient-to-br from-[#1b292e] via-[#101a1f] to-[#0b1216]
          px-7 py-10 text-center text-white
          shadow-[0_15px_45px_rgba(0,0,0,0.08)]
          transition-all duration-500
          group-hover:border-[#d9c9a6]/30
          group-hover:shadow-[0_25px_60px_rgba(16,26,31,0.22)]
          sm:min-h-[470px]
          lg:min-h-[490px]
        "
      >
        {/* Background Glow */}
        <div
          className="
            pointer-events-none absolute -right-24 -top-24 -z-10
            h-64 w-64 rounded-full
            bg-[#d9c9a6]/10 blur-[90px]
            transition-all duration-700
            group-hover:scale-150 group-hover:bg-[#d9c9a6]/20
          "
        />

        <div
          className="
            pointer-events-none absolute -bottom-32 -left-24 -z-10
            h-64 w-64 rounded-full
            bg-[#55a9a0]/10 blur-[90px]
            transition-all duration-700
            group-hover:scale-125
          "
        />

        {/* Top Decorative Line */}
        <div
          className="
            absolute left-1/2 top-0 h-px w-1/3
            -translate-x-1/2
            bg-gradient-to-r from-transparent via-[#d9c9a6]/60 to-transparent
            transition-all duration-500
            group-hover:w-2/3
          "
        />

        {/* Icon */}
        <motion.div
          variants={shouldReduceMotion ? {} : iconVariants}
          className="
            relative z-10 mb-8 flex h-24 w-24
            items-center justify-center rounded-[28px]
            border border-white/10
            bg-white/[0.04]
            shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]
            backdrop-blur-md
            transition-all duration-500
            group-hover:border-[#d9c9a6]/30
            group-hover:bg-[#d9c9a6]/10
            group-hover:shadow-[0_0_35px_rgba(217,201,166,0.12)]
          "
        >
          <Image
            src={item.icon}
            alt=""
            width={64}
            height={64}
            className="
              h-16 w-16 brightness-0 invert
              transition-transform duration-500
              group-hover:scale-110 group-hover:-rotate-6
            "
          />
        </motion.div>

        {/* Title */}
        <h3
          className="
            relative z-10 mb-5
            text-[25px] font-extrabold leading-[1.6]
            text-white transition-colors duration-300
            group-hover:text-[#e8d8b7]
            sm:text-[29px]
            lg:text-[32px]
          "
        >
          {item.title}
        </h3>

        {/* Description */}
        <p
          className="
            relative z-10 max-w-[340px]
            text-[15px] font-normal leading-[2]
            text-white/65 transition-colors duration-300
            group-hover:text-white/85
            sm:text-base lg:text-lg
          "
        >
          {item.desc}
        </p>

        {/* Bottom Accent */}
        <div
          className="
            absolute bottom-0 left-1/2 h-[3px] w-0
            -translate-x-1/2
            bg-gradient-to-r from-transparent via-[#d9c9a6] to-transparent
            transition-all duration-700
            group-hover:w-3/4
          "
        />

        {/* Card Number / Decoration */}
        <span
          className="
            pointer-events-none absolute bottom-5 right-7
            text-5xl font-black tracking-tighter
            text-white/[0.035] transition-all duration-500
            group-hover:text-[#d9c9a6]/10
          "
          aria-hidden="true"
        >
          0{item.id}
        </span>
      </div>

      {/* Details Button */}
      <Link
        href={item.href}
        className="
          group/btn relative flex h-[58px] items-center justify-center
          overflow-hidden rounded-full
          border-2 border-[#17221f]
          bg-transparent
          text-base font-bold text-[#17221f]
          transition-all duration-400
          hover:border-[#17221f] hover:!text-white
          sm:text-lg lg:text-xl
        "
      >
        {/* Button Background */}
        <span
          className="
            absolute inset-0 origin-right scale-x-0
            rounded-full bg-[#17221f]
            transition-transform duration-500
            group-hover/btn:scale-x-100
          "
        />

        <span
          className="relative z-10 transition-transform 
        duration-300 group-hover/btn:-translate-x-2"
        >
          {detailsLabel}
        </span>

        <svg
          className={`
    absolute z-10 h-6 w-6
    transition-transform duration-300
    group-hover/btn:translate-x-2
    ${item.href.startsWith("/fa/") ? "left-6" : "right-6 rotate-180"}
  `}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </Link>
    </motion.article>
  );
}
