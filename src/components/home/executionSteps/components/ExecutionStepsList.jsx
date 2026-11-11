import { formatNumber } from "@/lib/utils/formatNumber";

const CARD_HEIGHTS = [
  "h-[140px] sm:h-[180px] md:h-[200px] lg:h-[220px]",
  "h-[160px] sm:h-[220px] md:h-[250px] lg:h-[270px]",
  "h-[180px] sm:h-[260px] md:h-[300px] lg:h-[320px]",
  "h-[200px] sm:h-[300px] md:h-[350px] lg:h-[370px]",
  "h-[220px] sm:h-[340px] md:h-[400px] lg:h-[420px]",
];

export default function ExecutionStepsList({
  steps,
  locale,
  isRTL,
  activeStep,
  stepsRef,
  onStepClick,
}) {
  return (
    <ol
      ref={stepsRef}
      dir="ltr"
      className="
        flex w-full flex-row-reverse
        items-end gap-1.5 mt-[-12%]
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
            data-step-card
            data-step-number={step.id}
            dir={isRTL ? "rtl" : "ltr"}
            className={`
              relative min-w-0 flex-1
              overflow-hidden
              rounded-t-xl
              shadow-md
              sm:rounded-t-2xl
              lg:rounded-t-3xl
              ${CARD_HEIGHTS[i] || ""}
              transition-shadow duration-300
              hover:shadow-lg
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
              onClick={() => onStepClick(step.id)}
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
                  sm:text-xl md:text-3xl lg:text-4xl
                "
              >
                {stepNumber}
              </span>

              {/* Title and Description */}
              <div className="relative z-10 min-w-0">
                <span
                  className={`
                    mb-1 block h-[2px] w-4
                    sm:mb-2 sm:w-6 lg:mb-3 lg:w-8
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
              {/* Decorative Number */}
              <span
                dir="ltr"
                aria-hidden="true"
                className={`
    pointer-events-none absolute
    -bottom-1 -left-1
    text-3xl font-black leading-none
    tracking-tighter
    opacity-100
    sm:-bottom-2 sm:text-5xl
    md:text-7xl
    lg:-bottom-7 lg:-left-2 lg:text-[100px]
    ${isLast ? "text-[#111c20]/[0.07]" : "text-white/[0.07]"}
  `}
              >
                {stepNumber}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
