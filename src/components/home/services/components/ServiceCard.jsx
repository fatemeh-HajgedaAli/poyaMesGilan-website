"use client";

import Image from "next/image";
import Link from "@/components/common/DemoLink";
import { motion } from "framer-motion";

export default function ServiceCard({
  item,
  detailsLabel,
  shouldReduceMotion,
}) {
  const isFa = item.href.startsWith("/fa/");

  const cardNumber = String(item.id).padStart(2, "0");

  const localizedNumber = isFa
    ? cardNumber.replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit])
    : cardNumber;

  return (
    <motion.article
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -6,
              transition: {
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              },
            }
      }
      className="
        group mx-auto flex w-full max-w-[360px]
        flex-col gap-3
        lg:max-w-none
      "
    >
      {/* Main Card */}
      <div
        className="
          relative isolate flex min-h-[340px] flex-col
          items-center justify-center
          overflow-hidden rounded-[22px]
          border border-white/[0.08]
          bg-gradient-to-br from-[#1b292e] via-[#101a1f] to-[#0b1216]
          px-5 py-7 text-center text-white
          shadow-[0_15px_40px_rgba(0,0,0,0.08)]
          transition-all duration-500
          group-hover:border-[#d9c9a6]/30
          group-hover:shadow-[0_20px_45px_rgba(16,26,31,0.2)]
          sm:min-h-[360px]
          lg:min-h-[370px]
          lg:h-full
        "
      >
        {/* Background Glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -right-24 -top-24 -z-10
            h-56 w-56 rounded-full
            bg-[#d9c9a6]/10 blur-[80px]
            transition-all duration-700
            group-hover:scale-150
            group-hover:bg-[#d9c9a6]/20
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -bottom-28 -left-24 -z-10
            h-56 w-56 rounded-full
            bg-[#55a9a0]/10 blur-[80px]
            transition-all duration-700
            group-hover:scale-125
          "
        />

        {/* Top Decorative Line */}
        <div
          aria-hidden="true"
          className="
            absolute left-1/2 top-0 h-px w-1/3
            -translate-x-1/2
            bg-gradient-to-r
            from-transparent via-[#d9c9a6]/60 to-transparent
            transition-all duration-500
            group-hover:w-2/3
          "
        />

        {/* Icon */}
        <div
          className="
            relative z-10 mb-5 flex h-[76px] w-[76px]
            items-center justify-center rounded-[22px]
            border border-white/10
            bg-white/[0.04]
            shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]
            backdrop-blur-md
            transition-all duration-500
            group-hover:border-[#d9c9a6]/30
            group-hover:bg-[#d9c9a6]/10
            group-hover:shadow-[0_0_30px_rgba(217,201,166,0.12)]
          "
        >
          <Image
            src={item.icon}
            alt=""
            width={52}
            height={52}
            className="
              h-[52px] w-[52px] brightness-0 invert
              transition-transform duration-500
              group-hover:scale-110
              group-hover:-rotate-6
            "
          />
        </div>

        {/* Title */}
        <h3
          className="
            relative z-10 mb-3
            text-xl font-extrabold leading-[1.6]
            text-white transition-colors duration-300
            group-hover:text-[#e8d8b7]
            sm:text-[23px]
            lg:text-[25px]
          "
        >
          {item.title}
        </h3>

        {/* Description */}
        <p
          className="
            relative z-10 max-w-[300px]
            text-sm font-normal leading-[1.9]
            text-white/65 transition-colors duration-300
            group-hover:text-white/85
            sm:text-[15px]
          "
        >
          {item.desc}
        </p>

        {/* Bottom Accent */}
        <div
          aria-hidden="true"
          className="
            absolute bottom-0 left-1/2 h-[3px] w-0
            -translate-x-1/2
            bg-gradient-to-r
            from-transparent via-[#d9c9a6] to-transparent
            transition-all duration-700
            group-hover:w-3/4
          "
        />

        {/* Card Number */}
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute bottom-4 right-5
            text-4xl font-black tracking-tighter
            text-white/[0.035] transition-all duration-500
            group-hover:text-[#d9c9a6]/10
          "
        >
          {localizedNumber}
        </span>
      </div>

      {/* Details Button */}
      <Link
        href={item.href}
        className="
          group/btn relative flex h-[48px] items-center
          justify-center overflow-hidden rounded-full
          border-2 border-[#17221f]
          bg-transparent
          text-sm font-bold text-[#17221f]
          transition-all duration-300
          hover:border-[#17221f] hover:!text-white
          sm:text-base
        "
      >
        <span
          className="
            absolute inset-0 origin-right scale-x-0
            rounded-full bg-[#17221f]
            transition-transform duration-500
            group-hover/btn:scale-x-100
          "
        />

        <span
          className="
            relative z-10 transition-transform duration-300
            group-hover/btn:-translate-x-2
          "
        >
          {detailsLabel}
        </span>

        <svg
          className={`
            absolute z-10 h-5 w-5
            transition-transform duration-300
            group-hover/btn:translate-x-2
            ${isFa ? "left-5" : "right-5 rotate-180"}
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
