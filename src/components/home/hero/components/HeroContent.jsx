import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function HeroContent({
  currentLocale,
  title,
  subtitle,
  consultation,
  cooperation,
}) {
  const locale = currentLocale === "en" ? "en" : "fa";
  const isFa = locale === "fa";

  const contactHref = `/${locale}/contact`;

  return (
    <div
      dir={isFa ? "rtl" : "ltr"}
      className="
        relative z-10 flex w-full flex-col
        items-center justify-center
        px-4 text-center
        sm:px-6 lg:px-8
      "
    >
      {/* Hero Title */}
      <h1
        className="
          relative flex w-full
          items-center justify-center
          overflow-visible
          h-[19.91vw] max-h-[101.8px]
          sm:h-[88.5px]
          md:h-[84px]
          lg:h-[119.5px]
          xl:h-[128.3px]
        "
      >
        <Image
          src={
            isFa
              ? "/images/hero/heroTitle-fa.webp"
              : "/images/hero/heroTitle-en.svg"
          }
          alt={title}
          width={632}
          height={151}
          priority
          className={`
            absolute 
            h-auto object-contain mb-4

            ${
              isFa
                ? `
                  w-[min(90vw,460px)]
                  sm:w-[min(78vw,400px)]
                  md:w-[min(62vw,380px)]
                  lg:w-[min(65vw,540px)]
                  xl:w-[580px]
                `
                : `
                  w-[min(90vw,460px)]
                  sm:w-[min(85vw,460px)]
                  md:w-[min(80vw,540px)]
                  lg:w-[min(75vw,600px)]
                  xl:w-[640px]
lg:mt-12
                  scale-y-[2.194]
                  sm:scale-y-[1.908]
                  md:scale-y-[1.544]
                  lg:scale-y-[1.974]
                  xl:scale-y-[1.988]
                `
            }
          `}
        />
      </h1>

      {/* Hero Description */}
      <p
        className={`
          mx-auto mt-12 w-full
          text-center text-white leading-relaxed
          sm:mt-12
          md:mt-10
          lg:mt-12

          ${
            isFa
              ? `
                max-w-[90%] text-[13px]
                sm:max-w-[80%] sm:text-sm
                md:max-w-[680px] md:text-base
                lg:max-w-[800px] lg:text-lg
                xl:text-xl
              `
              : `
                max-w-[90%] text-xs
                sm:max-w-[85%] sm:text-sm
                md:max-w-[700px] md:text-base
                lg:max-w-[850px] lg:text-xl
                xl:text-xl
              `
          }
        `}
      >
        {subtitle}
      </p>

      {/* Hero Actions */}
      <div
        className="
          mx-auto mt-7
          flex w-full flex-col
          items-center justify-center
          gap-3

          sm:mt-8 sm:w-auto sm:flex-row sm:gap-4
          md:mt-9
          lg:mt-10
        "
      >
        {/* Consultation */}
        <Link
          href={contactHref}
          className="
            flex h-13 w-full max-w-[280px]
            shrink-0 items-center justify-center
            rounded-full bg-dark
            px-5 text-center text-sm font-medium
            !text-white
            transition-all duration-300
            hover:bg-white hover:!text-dark

            sm:w-[190px]
            md:h-[50px] md:w-[210px]
            lg:w-[225px]
            xl:w-[240px]
          "
        >
          {consultation}
        </Link>

        {/* Cooperation */}
        <Link
          href={contactHref}
          className="
            group flex h-12 w-full max-w-[280px]
            shrink-0 items-center justify-center gap-2
            rounded-full bg-white
            px-5 text-center text-sm font-medium
            !text-dark
            transition-all duration-300
            hover:bg-sand-light

            sm:w-[190px]
            md:h-[50px] md:w-[210px]
            lg:w-[225px]
            xl:w-[240px]
          "
        >
          <span>{cooperation}</span>

          {isFa ? (
            <ArrowLeft
              className="
                size-[1.1em] shrink-0
                transition-transform duration-300
                group-hover:-translate-x-1
              "
              aria-hidden="true"
            />
          ) : (
            <ArrowRight
              className="
                size-[1.1em] shrink-0
                transition-transform duration-300
                group-hover:translate-x-1
              "
              aria-hidden="true"
            />
          )}
        </Link>
      </div>
    </div>
  );
}
