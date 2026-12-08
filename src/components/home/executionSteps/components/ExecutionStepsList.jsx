import { formatNumber } from "@/lib/utils/formatNumber";

const CARD_MIN_HEIGHTS = [
  "min-h-[180px] sm:min-h-[220px] md:min-h-[250px] lg:min-h-[280px]",
  "min-h-[190px] sm:min-h-[240px] md:min-h-[280px] lg:min-h-[310px]",
  "min-h-[200px] sm:min-h-[260px] md:min-h-[310px] lg:min-h-[340px]",
  "min-h-[210px] sm:min-h-[280px] md:min-h-[340px] lg:min-h-[370px]",
  "min-h-[220px] sm:min-h-[300px] md:min-h-[370px] lg:min-h-[400px]",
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
      className={`
        hidden w-full items-end
        gap-2 overflow-x-auto overflow-y-hidden
        mt-[-5%] px-3 pb-4
        snap-x snap-mandatory
        scrollbar-none
        sm:flex sm:gap-2 sm:mt-[-12%] sm:px-0
        md:gap-3
        lg:gap-4 lg:overflow-visible lg:pb-0
        ${isRTL ? "flex-row-reverse" : "flex-row"}
      `}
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
              w-[115px] min-w-0
              overflow-hidden rounded-t-2xl
              border-0 shadow-md
              transition-all duration-500
              sm:w-auto sm:flex-1
              ${CARD_MIN_HEIGHTS[i] || "min-h-[220px]"}
              ${
                isLast
                  ? "bg-[#d9cbb0] text-[#111c20]"
                  : "bg-[#111c20] text-white"
              }
            `}
          >
            {/* Decorative Number */}
            <span
              dir="ltr"
              aria-hidden="true"
              className={`
                pointer-events-none absolute
                bottom-0 left-0
                z-0
                text-5xl font-black leading-none
                tracking-tighter opacity-[0.07]
                sm:text-5xl
                md:text-7xl
                lg:left-2 lg:text-[50px]
                ${isLast ? "text-[#111c20]" : "text-white"}
              `}
            >
              {stepNumber}
            </span>

            {/* Card Content */}
            <button
              type="button"
              onClick={() => onStepClick?.(step.id)}
              aria-expanded={isActive}
              aria-controls="execution-step-description"
              className={`
                relative z-10
                flex h-full min-h-inherit w-full min-w-0
                flex-col
                items-center justify-center
                gap-3 p-2 text-center
                sm:items-stretch sm:justify-start
                sm:gap-3 sm:p-3 sm:text-start
                md:gap-4 md:p-3
                lg:gap-5 lg:p-4
                ${isRTL ? "text-right" : "text-left"}
              `}
            >
              {/* Step Number */}
              <span
                dir="ltr"
                className="
                  relative z-10 shrink-0
                  text-xl font-black tracking-tight
                  sm:text-xl
                  md:text-2xl lg:text-3xl
                "
              >
                {stepNumber}
              </span>

              {/* Title and Description */}
              <div className="relative z-10 w-full min-w-0 flex-1">
                <span
                  className={`
                    mb-2 block h-[2px] w-6
                    lg:mb-3 lg:w-8
                    ${isLast ? "bg-[#a66a3f]" : "bg-[#c49a6c]"}
                  `}
                />

                <h3
                  className="
                    w-full min-w-0
                    break-words [overflow-wrap:anywhere]
                    text-xs font-bold leading-5
                    sm:text-xs sm:leading-5
                    md:text-sm md:leading-6
                    lg:text-base lg:leading-6
                  "
                >
                  {step.title}
                </h3>

                {/* Tablet and Desktop Description */}
                <p
                  className={`
                    hidden w-full min-w-0
                    md:mt-2 md:block
                    md:whitespace-normal
                    md:break-words md:[overflow-wrap:anywhere]
                    md:text-xs md:leading-5
                    lg:mt-3 lg:text-sm lg:leading-6
                    ${isLast ? "text-[#111c20]/65" : "text-white/55"}
                  `}
                >
                  {step.description}
                </p>
              </div>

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
