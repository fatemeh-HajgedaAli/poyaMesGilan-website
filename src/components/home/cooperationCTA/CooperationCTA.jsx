"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getDictionary } from "@/lib/i18n/index";

export default function CooperationCTA() {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";
  const isFa = currentLocale === "fa";

  const dict = getDictionary(currentLocale);
  const text = dict.cooperationCTA;

  const phoneNumber = "+989XXXXXXXXX";

  return (
    <section
      dir={isFa ? "rtl" : "ltr"}
      lang={currentLocale}
      className="bg-[#f0f0f0]"
      aria-label={text.ariaLabel}
    >
      <div
        className="
          relative isolate flex
          h-[100svh] min-h-[620px] w-full
          flex-col items-center justify-center
          overflow-hidden
          bg-[#07151a]
          px-4 py-12
          sm:px-10
        "
        style={{
          backgroundImage: `
            linear-gradient(
              110deg,
              rgba(7,21,26,0.72),
              rgba(7,21,26,0.88)
            ),
            url('/images/cooperation/cooperation.webp')
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark Gradient Overlay */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0 z-0
            bg-gradient-to-b
            from-[#07151a]/40
            via-[#07151a]/65
            to-[#07151a]/95
          "
        />

        {/* Dot Grid */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            z-0 opacity-40
          "
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.55) 1px, transparent 1.5px)",
            backgroundSize: "24px 24px",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 80% at 50% 100%, #000 5%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 85% 80% at 50% 100%, #000 5%, transparent 100%)",
          }}
        />

        {/* Golden Bottom Glow */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-x-0 bottom-0 z-0 h-[55%]
          "
          style={{
            background:
              "radial-gradient(ellipse 55% 65% at 50% 100%, rgba(255,205,135,0.42) 0%, rgba(214,160,90,0.16) 38%, transparent 75%)",
          }}
        />

        {/* Golden Horizon */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute z-10
            -bottom-[65%] left-1/2
            h-full w-[125%]
            -translate-x-1/2
            rounded-[50%]
            border-t border-[#f3d9a8]/50
            shadow-[0_-5px_45px_rgba(255,214,160,0.3)]
          "
        />

        {/* Main Content */}
        <div
          className="
            relative z-20 mx-auto
            flex w-full max-w-4xl flex-1
            flex-col items-center justify-center
            text-center
          "
        >
          {/* Heading */}
          <h2
            className="
              text-4xl font-black leading-tight
              tracking-tight text-white
              sm:text-5xl
              md:text-6xl
              lg:text-7xl
            "
          >
            {text.title}
          </h2>

          {/* Heading Accent */}
          <div
            aria-hidden="true"
            className="
              mt-6 h-1 w-20 rounded-full
              bg-gradient-to-r
              from-transparent via-[#f3d9a8] to-transparent
            "
          />

          {/* Description */}
          <p
            className="
              mt-7 max-w-2xl
              text-sm leading-8
              text-white/80
              sm:text-base sm:leading-9
              md:text-lg
            "
          >
            {text.description}
          </p>
        </div>

        {/* Actions */}
        <div
          className="
    relative z-20 mx-auto mb-8
    flex w-full max-w-[560px]
    flex-row items-center justify-center
    gap-3 px-1
    sm:mb-12 sm:gap-5
  "
        >
          {/* Contact Page */}
          <Link
            href={`/${currentLocale}/contact`}
            className="
      group inline-flex min-w-0 flex-1
      items-center justify-center gap-2
      whitespace-nowrap rounded-full
      border border-[#f3d9a8]/70
      bg-[#f3d9a8]
      px-3 py-3
      text-[11px] font-bold text-[#07151a]
      transition-all duration-300
      hover:-translate-y-1
      hover:bg-[#fff0d1]
      hover:shadow-[0_6px_20px_rgba(243,217,168,0.15)]
      sm:min-w-[190px] sm:flex-none
      sm:px-8 sm:py-4 sm:text-sm
      md:px-10 md:text-base
    "
          >
            {text.contact}

            <span
              aria-hidden="true"
              className={`
        text-lg transition-transform duration-300
        ${isFa ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}
      `}
            >
              {isFa ? "←" : "→"}
            </span>
          </Link>

          {/* Direct Call */}
          <a
            href={`tel:${phoneNumber}`}
            className="
      group inline-flex min-w-0 flex-1
      items-center justify-center gap-2
      whitespace-nowrap rounded-full
      border border-white/30
      bg-white/10
      px-3 py-3
      text-[11px] font-bold text-white
      backdrop-blur-sm
      transition-all duration-300
      hover:-translate-y-1
      hover:border-[#f3d9a8]/70
      hover:bg-[#f3d9a8]
      hover:text-[#07151a]
      sm:min-w-[210px] sm:flex-none
      sm:px-8 sm:py-4 sm:text-sm
      md:px-10 md:text-base
    "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[17px] w-[17px] shrink-0 sm:h-5 sm:w-5"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
            </svg>

            {text.call}
          </a>
        </div>
      </div>
    </section>
  );
}
