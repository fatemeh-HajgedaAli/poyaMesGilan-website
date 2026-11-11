import { formatNumber } from "@/lib/utils/formatNumber";

export default function ExecutionStepDescription({
  selectedStep,
  locale,
  isRTL,
  onClose,
}) {
  return (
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
              p-5 text-white sm:p-6
            "
          >
            <button
              type="button"
              onClick={onClose}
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
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M18 6 6 18M6 6l12 12"
                />
              </svg>
            </button>

            <div className="relative z-10 flex items-center gap-3 pe-10">
              <span dir="ltr" className="text-3xl font-black text-[#c49a6c]">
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

            <p className="relative z-10 mt-4 text-sm leading-8 text-white/70 sm:text-base sm:leading-9">
              {selectedStep.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
