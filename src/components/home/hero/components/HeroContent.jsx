import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function HeroContent({
  isFa,
  title,
  subtitle,
  consultation,
  cooperation,
}) {
  return (
    <div
      className={`
    relative z-10 flex w-full flex-col
    -translate-y-4 sm:-translate-y-10 lg:-translate-y-10
    items-center justify-center text-center
    ${isFa ? "px-4 sm:px-6 lg:px-8" : "px-3 sm:px-5 lg:px-8"}
  `}
    >
      {/* Hero Title */}
      <h1
        aria-label={title}
        className="flex w-full items-center justify-center"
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
            h-auto object-contain
            ${
              isFa
                ? `
                  mb-10
                  w-[min(82vw,320px)]
                  sm:w-[min(78vw,400px)]
                  md:w-[min(72vw,480px)]
                  lg:w-[min(65vw,540px)]
                  xl:w-[580px]
                `
                : `
                  mb-8
                  w-[min(90vw,460px)]
                  sm:w-[min(85vw,460px)]
                  md:w-[min(80vw,540px)]
                  lg:w-[min(75vw,600px)]
                  xl:w-[640px]
                `
            }
          `}
        />
      </h1>

      {/* Hero Description */}
      <p
        className={`
          mx-auto w-full text-center text-white
          ${
            isFa
              ? `
                -mt-14 max-w-[90%]
                text-[13px] leading-relaxed
                sm:max-w-[80%] sm:text-sm
                md:max-w-[680px] md:text-base
                lg:max-w-[800px] lg:text-lg
                xl:text-xl
              `
              : `
                -mt-8 max-w-[95%]
                text-[12px] leading-relaxed
                sm:max-w-[85%] sm:text-sm
                md:max-w-[700px] md:text-base
                lg:max-w-[850px] lg:text-lg
                xl:text-xl
              `
          }
        `}
      >
        {subtitle}
      </p>

      {/* Hero Actions */}
      <div
        className={`
          mx-auto flex w-full flex-col
          items-center justify-center
          sm:w-auto sm:flex-row
          ${
            isFa
              ? `
                mt-5 gap-2.5
                sm:mt-5 sm:gap-3
                md:mt-6
                lg:mt-7
              `
              : `
                mt-6 gap-3
                sm:mt-5 sm:gap-4
                md:mt-7
                lg:mt-8
              `
          }
        `}
      >
        {/* Consultation */}
        <a
          href="#contact"
          className={`
            flex w-full max-w-[220px]
            items-center justify-center
            rounded-full bg-foreground
            text-center !text-white
            transition-colors duration-300
            hover:!bg-white hover:!text-black
            ${
              isFa
                ? `
                  h-10 px-5 text-xs
                  sm:h-10 sm:w-[180px]
                  md:h-11 md:w-[210px] md:text-sm
                  lg:h-12 lg:w-[220px] lg:text-base
                  xl:h-[50px] xl:w-[240px]
                `
                : `
                  h-10 px-4 text-[11px]
                  sm:h-10 sm:w-[190px]
                  md:h-11 md:w-[220px] md:text-sm
                  lg:h-12 lg:w-[235px] lg:text-base
                  xl:h-[50px] xl:w-[250px]
                `
            }
          `}
        >
          {consultation}
        </a>

        {/* Cooperation */}
        <a
          href="#services"
          className={`
            group flex w-full max-w-[220px]
            items-center justify-center gap-2
            rounded-full bg-white
            text-center !text-[#17221f]
            transition-colors duration-300
            hover:bg-[#efe6d3]
            ${
              isFa
                ? `
                  h-10 px-5 text-xs
                  sm:h-10 sm:w-[180px]
                  md:h-11 md:w-[210px] md:text-sm
                  lg:h-12 lg:w-[245px] lg:text-base
                  xl:h-[50px] xl:w-[260px]
                `
                : `
                  h-10 px-4 text-[11px] pt-1
                  sm:h-10 sm:w-[190px]
                  md:h-11 md:w-[220px] md:text-sm
                  lg:h-12 lg:w-[255px] lg:text-base
                  xl:h-[50px] xl:w-[270px]
                `
            }
          `}
        >
          {cooperation}

          {isFa ? (
            <ArrowLeft className="size-[1.1em] shrink-0" aria-hidden="true" />
          ) : (
            <ArrowRight className="size-[1.1em] shrink-0" aria-hidden="true" />
          )}
        </a>
      </div>
    </div>
  );
}
