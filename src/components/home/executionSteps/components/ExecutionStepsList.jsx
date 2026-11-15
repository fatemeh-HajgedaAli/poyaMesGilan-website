import { formatNumber } from "@/lib/utils/formatNumber";

const CARD_HEIGHTS = [
  "h-[140px] sm:h-[180px] md:h-[200px] lg:h-[220px]",
  "h-[160px] sm:h-[220px] md:h-[250px] lg:h-[270px]",
  "h-[180px] sm:h-[260px] md:h-[300px] lg:h-[320px]",
  "h-[200px] sm:h-[300px] md:h-[350px] lg:h-[370px]",
  "h-[220px] sm:h-[340px] md:h-[400px] lg:h-[420px]",
];

export default function ExecutionStepsList({
  steps = [],
  locale,
  isRTL,
  activeStep,
  stepsRef,
  onStepClick,
}) {
  if (!steps.length) return null;

  return (
    <ol
      ref={stepsRef}
      dir="ltr"
      className="
        flex w-full flex-row-reverse items-end
        gap-2 overflow-x-auto overflow-y-hidden
        mt-[-5%] px-3 pb-4
        snap-x snap-mandatory
        scrollbar-none
        sm:gap-2 sm:mt-[-12%] sm:px-0
        md:gap-3
        lg:gap-4 lg:overflow-visible lg:pb-0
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
            data-step-card
            data-step-number={step.id}
            dir={isRTL ? "rtl" : "ltr"}
            className={`
              group relative flex-none snap-center
              w-[115px]
              overflow-hidden rounded-t-2xl
              shadow-md transition-all duration-500
              sm:w-auto sm:flex-1
              ${CARD_HEIGHTS[i] || ""}
              ${
                isLast
                  ? "bg-[#d9cbb0] text-[#111c20]"
                  : "bg-[#111c20] text-white"
              }
              ${
                isActive
                  ? "ring-2 ring-[#a66a3f] ring-offset-2 shadow-xl"
                  : "opacity-90 hover:opacity-100"
              }
            `}
          >
            <button
              type="button"
              onClick={() => onStepClick?.(step.id)}
              aria-expanded={isActive}
              aria-controls="execution-step-description"
              className="
                relative flex h-full w-full
                flex-col items-center justify-center
                gap-3 p-2 text-center
                sm:items-stretch sm:justify-start
                sm:gap-3 sm:p-2 sm:text-start
                md:gap-5 md:p-3
                lg:p-4
              "
            >
              {/* Number */}
              <span
                dir="ltr"
                className="
                  relative z-10
                  text-xl font-black tracking-tight
                  sm:self-start sm:text-xl
                  md:text-3xl lg:text-4xl
                "
              >
                {stepNumber}
              </span>

              {/* Title and Description */}
              <div className="relative z-10 min-w-0">
                <span
                  className={`
                    mx-auto mb-2 block h-[2px] w-6
                    sm:mx-0 sm:mb-2 sm:w-6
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
                  -bottom-1 -left-1
                  text-5xl font-black leading-none
                  tracking-tighter opacity-[0.07]
                  sm:-bottom-2 sm:text-5xl
                  md:text-7xl
                  lg:-bottom-7 lg:-left-2 lg:text-[100px]
                  ${isLast ? "text-[#111c20]" : "text-white"}
                `}
              >
                {stepNumber}
              </span>

              {/* Active Indicator */}
              {isActive && (
                <span
                  className="
                    absolute bottom-0 left-1/2
                    h-1 w-10 -translate-x-1/2
                    rounded-full bg-[#c49a6c]
                    sm:hidden
                  "
                />
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
