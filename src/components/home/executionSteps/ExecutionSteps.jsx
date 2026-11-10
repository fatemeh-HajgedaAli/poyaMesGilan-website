"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";
import { formatNumber } from "@/lib/utils/formatNumber";

const CARD_HEIGHTS = [
  "h-[140px] sm:h-[180px] md:h-[230px] lg:h-[250px]",
  "h-[160px] sm:h-[220px] md:h-[300px] lg:h-[320px]",
  "h-[180px] sm:h-[260px] md:h-[370px] lg:h-[390px]",
  "h-[200px] sm:h-[300px] md:h-[440px] lg:h-[460px]",
  "h-[220px] sm:h-[340px] md:h-[510px] lg:h-[530px]",
];

export default function ExecutionSteps() {
  const params = useParams();

  const locale = params.locale === "en" ? "en" : "fa";
  const isRTL = locale === "fa";

  const t = getDictionary(locale);
  const steps = t.executionSteps.steps;

  const [activeStep, setActiveStep] = useState(null);

  if (!steps?.length) return null;

  const selectedStep = steps.find((step) => step.id === activeStep);

  const handleStepClick = (stepId) => {
    setActiveStep((current) => (current === stepId ? null : stepId));
  };

  return (
    <section
      id="process"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      aria-label={t.executionSteps.title}
      className="
        flex min-h-[100svh] items-center
        overflow-hidden
        bg-white
        px-4 py-12
        sm:px-8
        md:px-10
        lg:px-12 lg:py-14
      "
    >
      <div className="relative mx-auto w-full max-w-6xl">
        {/* Heading */}
        <div className="mb-8 max-w-2xl sm:mb-10 lg:mb-8">
          <h2 className="text-3xl font-extrabold text-[#111c20] sm:text-4xl md:text-6xl lg:text-6xl">
            {t.executionSteps.title}
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#111c20]/70 sm:text-base sm:leading-8 md:text-xl lg:mt-3">
            {t.executionSteps.description}
          </p>
        </div>

        {/* Mobile & Tablet Guide */}
        <p
          className="
            mx-auto mb-5 w-fit
            rounded-full
            border border-[#c49a6c]/30
            bg-[#d9cbb0]/30
            px-3 py-1.5
            text-center
            text-xs font-medium
            leading-7
            text-[#111c20]/75
            shadow-sm
            md:text-sm
            lg:hidden
          "
        >
          {isRTL
            ? "برای مشاهده اطلاعات، روی کارت‌ها کلیک کنید"
            : "Click on the cards to view their information"}
        </p>

        {/* Steps */}
        <ol
          dir="ltr"
          className="
            flex w-full flex-row-reverse lg:-mt-[15%]
            items-end gap-1.5
            sm:gap-2
            md:gap-3
            lg:gap-4
          "
        >
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1;
            const isActive = activeStep === step.id;

            const stepNumber = formatNumber(step.id, locale, {
              minimumIntegerDigits: 2,
              useGrouping: false,
            });

            return (
              <li
                key={step.id}
                dir={isRTL ? "rtl" : "ltr"}
                className={`
                  relative min-w-0 flex-1
                  overflow-hidden
                  rounded-t-xl
                  shadow-md
                  sm:rounded-t-2xl
                  lg:rounded-t-3xl
                  ${CARD_HEIGHTS[i] || ""}
                  transition-all duration-300
                  hover:-translate-y-1
                  ${
                    isLast
                      ? "bg-[#d9cbb0] text-[#111c20]"
                      : "bg-[#111c20] text-white"
                  }
                  ${isActive ? "ring-2 ring-[#a66a3f] ring-offset-2" : ""}
                `}
              >
                <button
                  type="button"
                  onClick={() => handleStepClick(step.id)}
                  aria-expanded={isActive}
                  aria-controls="execution-step-description"
                  className="
                    flex h-full w-full
                    flex-col items-stretch justify-start
                    gap-3
                    p-1.5 text-start
                    sm:gap-4 sm:p-2
                    md:gap-5 md:p-3
                    lg:gap-5 lg:p-4
                  "
                >
                  {/* Number */}
                  <span
                    dir="ltr"
                    className="
                      self-start
                      text-base font-black tracking-tight
                      sm:text-xl
                      md:text-3xl
                      lg:text-4xl
                    "
                  >
                    {stepNumber}
                  </span>

                  {/* Title and Description */}
                  <div className="relative z-10 min-w-0">
                    <span
                      className={`
                        mb-1 block h-[2px] w-4
                        sm:mb-2 sm:w-6
                        lg:mb-3 lg:w-8
                        ${isLast ? "bg-[#a66a3f]" : "bg-[#c49a6c]"}
                      `}
                    />

                    <h3
                      className="
                        line-clamp-3
                        text-xs font-bold leading-5
                        sm:text-xs sm:leading-5
                        md:text-sm md:leading-6
                        lg:text-base lg:leading-7
                      "
                    >
                      {step.title}
                    </h3>

                    {/* Tablet and Desktop Description */}
                    <p
                      className={`
                        hidden
                        md:mt-2 md:line-clamp-3 md:block
                        md:text-xs md:leading-5
                        lg:mt-3 lg:line-clamp-4
                        lg:text-sm lg:leading-6
                        ${isLast ? "text-[#111c20]/65" : "text-white/55"}
                      `}
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Decorative Number */}
                  <span
                    dir="ltr"
                    aria-hidden="true"
                    className={`
                      pointer-events-none absolute
                      -bottom-2 -left-1
                      text-4xl font-black leading-none
                      sm:text-6xl
                      md:text-8xl
                      lg:-bottom-7 lg:-left-2 lg:text-[100px]
                      ${isLast ? "text-black/[0.035]" : "text-white/[0.035]"}
                    `}
                  >
                    {stepNumber}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Mobile Description */}
        <div
          id="execution-step-description"
          aria-live="polite"
          className={`
            grid transition-all duration-500 ease-in-out
            md:hidden
            ${
              selectedStep
                ? "mt-4 grid-rows-[1fr] opacity-100"
                : "mt-0 grid-rows-[0fr] opacity-0"
            }
          `}
        >
          <div className="overflow-hidden">
            {selectedStep && (
              <div
                dir={isRTL ? "rtl" : "ltr"}
                className="
                  relative overflow-hidden
                  rounded-2xl
                  bg-[#111c20]
                  p-5 text-white
                  sm:p-6
                "
              >
                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => setActiveStep(null)}
                  aria-label={isRTL ? "بستن توضیحات" : "Close description"}
                  className="
                    absolute end-4 top-4 z-20
                    flex h-8 w-8 items-center justify-center
                    rounded-full bg-white/10
                    text-white transition-colors
                    hover:bg-white/20
                  "
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18 6 6 18M6 6l12 12"
                    />
                  </svg>
                </button>

                {/* Description Header */}
                <div className="relative z-10 flex items-center gap-3 pe-10">
                  <span
                    dir="ltr"
                    className="text-3xl font-black text-[#c49a6c]"
                  >
                    {formatNumber(selectedStep.id, locale, {
                      minimumIntegerDigits: 2,
                      useGrouping: false,
                    })}
                  </span>

                  <h3 className="text-base font-bold leading-7 sm:text-lg">
                    {selectedStep.title}
                  </h3>
                </div>

                <span className="relative z-10 mt-4 block h-[2px] w-10 bg-[#c49a6c]" />

                {/* Full Description */}
                <p className="relative z-10 mt-4 text-sm leading-8 text-white/70 sm:text-base sm:leading-9">
                  {selectedStep.description}
                </p>

                {/* Decorative Number */}
                <span
                  dir="ltr"
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute
                    -bottom-8 -left-2
                    text-8xl font-black leading-none
                    text-white/[0.035]
                  "
                >
                  {formatNumber(selectedStep.id, locale, {
                    minimumIntegerDigits: 2,
                    useGrouping: false,
                  })}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
