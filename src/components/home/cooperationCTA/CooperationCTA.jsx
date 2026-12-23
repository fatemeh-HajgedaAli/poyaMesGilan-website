"use client";

import Link from "@/components/common/DemoLink";
import { useParams } from "next/navigation";
import { getDictionary } from "@/lib/i18n/index";

export default function CooperationCTA({ phoneNumber = "" }) {
  const { locale } = useParams();

  const currentLocale = locale === "en" ? "en" : "fa";
  const isFa = currentLocale === "fa";

  const dict = getDictionary(currentLocale);
  const text = dict.cooperationCTA;

  const normalizedPhone = phoneNumber.trim();
  const hasPhoneNumber = normalizedPhone.length > 0;

  return (
    <section
      dir={isFa ? "rtl" : "ltr"}
      lang={currentLocale}
      aria-label={text.ariaLabel}
      className="
        relative isolate mx-2 my-3 flex
        min-h-[420px] w-auto
        flex-col items-center justify-center
        overflow-hidden rounded-[28px]
        px-3 py-10
        sm:mx-4 sm:min-h-[480px] sm:px-4
        sm:rounded-[32px]
        lg:mx-10 lg:my-3 lg:min-h-[460px]
        lg:rounded-[32px] lg:px-8 lg:py-8
        xl:mx-16 xl:min-h-[500px]
      "
      style={{
        backgroundImage: "url('/poyaMesGilan-website/images/cooperation/cooperation.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Main Content */}
      <div
        className="
          relative z-20 mx-auto
          flex w-full max-w-4xl
          flex-col items-center justify-center
          py-8 text-center
          sm:py-12
          lg:max-w-3xl lg:py-2
        "
      >
        {/* Heading */}
        <h2
          className="
            text-3xl font-black leading-tight
            tracking-tight text-white
            sm:text-5xl
            md:text-6xl
            lg:text-5xl
            xl:text-6xl
          "
        >
          {text.title}
        </h2>

        {/* Heading Accent */}
        <div
          aria-hidden="true"
          className="
            mt-4 h-1 w-16 rounded-full
            bg-gradient-to-r
            from-transparent via-[#f3d9a8] to-transparent
            sm:mt-4 sm:w-20
            lg:mt-3 lg:w-16
          "
        />

        {/* Description */}
        <p
          className="
            mt-4 max-w-2xl
            text-sm leading-8
            text-white/80
            sm:mt-6 sm:text-base sm:leading-9
            md:text-lg
            lg:mt-4 lg:text-base lg:leading-8
          "
        >
          {text.description}
        </p>

        {/* Actions */}
        <div
          className="
            mt-7 flex w-full max-w-[640px]
            flex-row items-center justify-center
            gap-3
            sm:mt-9 sm:gap-6
            lg:mt-6 lg:max-w-[560px] lg:gap-4
          "
        >
          {/* Direct Call */}
          {hasPhoneNumber ? (
            <a
              href={`tel:${normalizedPhone}`}
              className="
                inline-flex min-w-0 flex-1
                items-center justify-center
                whitespace-nowrap rounded-full
                bg-white/10 px-4 py-3
                text-sm font-bold !text-white
                backdrop-blur-sm
                transition-all duration-300
                hover:-translate-y-1 hover:bg-white/20
                sm:min-w-[170px] sm:flex-none
                sm:px-10 sm:py-3.5 sm:text-lg
                md:min-w-[210px] md:text-xl
                lg:min-w-[170px] lg:px-7 lg:py-3 lg:text-base
              "
            >
              {text.call}
            </a>
          ) : null}

          {/* Contact Page */}
          <Link
            href={`/${currentLocale}/contact`}
            className="
              inline-flex min-w-0 flex-1
              items-center justify-center
              whitespace-nowrap rounded-full
              bg-white px-4 py-3
              text-sm font-bold text-[#07151a]
              transition-all duration-300
              hover:-translate-y-1 hover:bg-[#fff0d1]
              sm:min-w-[240px] sm:flex-none
              sm:px-10 sm:py-3.5 sm:text-lg
              md:min-w-[330px] md:text-xl
              lg:min-w-[240px] lg:px-8 lg:py-3 lg:text-base
            "
          >
            {text.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}