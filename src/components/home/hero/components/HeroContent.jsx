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
    <div className="relative z-10 flex w-full flex-col items-center px-4 text-center sm:px-6 lg:px-8">
      {/* Hero Title */}
      <h1 aria-label={title} className="flex w-full justify-center">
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
          className="
            mb-4 h-auto w-[min(82vw,320px)] object-contain
             sm:w-[min(78vw,400px)]
           md:w-[min(72vw,480px)]
          lg:w-[min(65vw,540px)]
            xl:xl:w-[580px]
          "
        />
      </h1>

      {/* Hero Description */}
      <p
        className="
         max-w-[90%] -mt-12
          text-[13px] leading-relaxed text-white
          sm:max-w-[80%] sm:text-sm
          md:max-w-[680px] md:text-base
          lg:lg:max-w-[800px] lg:text-lg
          xl:text-xl
        "
      >
        {subtitle}
      </p>

      {/* Hero Actions */}
      <div
        className="
          mt-4 flex w-full flex-col items-center justify-center gap-2.5
          sm:mt-5 sm:w-auto sm:flex-row sm:gap-3
          md:mt-6 md:gap-3
          lg:mt-7
        "
      >
        {/* Consultation */}
        <a
          href="#contact"
          className="
            flex h-10 w-full max-w-[220px] items-center justify-center
            rounded-full bg-foreground px-5 text-xs !text-white
            transition-colors duration-300
            hover:!bg-white hover:!text-black
            sm:h-10 sm:w-[180px]
            md:h-11 md:w-[210px] md:text-sm
            lg:h-12 lg:w-[220px] lg:text-base
            xl:h-[50px] xl:w-[240px]
          "
        >
          {consultation}
        </a>

        {/* Cooperation */}
        <a
          href="#services"
          className="
            group flex h-10 w-full max-w-[220px] items-center
            justify-center gap-2 rounded-full bg-white px-5
            text-xs !text-[#17221f]
            transition-colors duration-300 hover:bg-[#efe6d3]
            sm:h-10 sm:w-[180px]
            md:h-11 md:w-[210px] md:text-sm
            lg:h-12 lg:w-[245px] lg:text-base
            xl:h-[50px] xl:w-[260px]
          "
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
