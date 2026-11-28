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
        items-center justify-center text-center
        px-4 sm:px-6 lg:px-8
      `}
    >
      {/* Hero Title */}
      <h1 className="flex w-full items-center justify-center">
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
                  w-[min(82vw,320px)]
                  sm:w-[min(78vw,400px)]
                  md:w-[min(72vw,480px)]
                  lg:w-[min(65vw,540px)]
                  xl:w-[580px]
                `
                : `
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
          mx-auto mt-5 sm:mt-6 md:mt-[-2%]
          w-full text-center text-white
          leading-relaxed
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
                max-w-[95%] text-xs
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
          mx-auto mt-7 sm:mt-8 md:mt-9 lg:mt-10
          flex w-full flex-col
          items-center justify-center
          gap-3 sm:w-auto sm:flex-row sm:gap-4
        `}
      >
        {/* Consultation */}
        <a
          href="#contact"
          className={`
            flex h-11 w-full max-w-[280px]
            items-center justify-center
            rounded-full bg-foreground
            px-5 text-center text-xs
            !text-white
            transition-all duration-300
            hover:!bg-white hover:!text-black
            sm:h-11 sm:w-[190px]
            md:h-12 md:w-[210px] md:text-sm
            lg:w-[220px] lg:text-base
            xl:h-[50px] xl:w-[240px]
          `}
        >
          {consultation}
        </a>

        {/* Cooperation */}
        <a
          href="#services"
          className={`
            group flex h-11 w-full max-w-[280px]
            items-center justify-center gap-2
            rounded-full bg-white
            px-5 text-center text-xs
            !text-[#17221f]
            transition-all duration-300
            hover:bg-[#efe6d3]
            sm:h-11 sm:w-[190px]
            md:h-12 md:w-[220px] md:text-sm
            lg:w-[245px] lg:text-base
            xl:h-[50px] xl:w-[260px]
          `}
        >
          {cooperation}

          {isFa ? (
            <ArrowLeft
              className="size-[1.1em] shrink-0 transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          ) : (
            <ArrowRight
              className="size-[1.1em] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          )}
        </a>
      </div>
    </div>
  );
}
