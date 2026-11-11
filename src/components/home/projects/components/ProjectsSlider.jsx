import Image from "next/image";

function ArrowIcon({ direction = "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-5 w-5 md:h-6 md:w-6 ${
        direction === "left" ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

const navigationButtonClass = `
  absolute z-20
  flex h-9 w-9 items-center justify-center
  rounded-full
  bg-[#1a1226] text-white
  shadow-xl
  transition-all duration-300
  hover:scale-110 hover:bg-[#352344]
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-[#1a1226]
  sm:h-11 sm:w-11
`;

export default function ProjectsSlider({
  projects,
  current,
  isRTL,
  labels,
  onPrevious,
  onNext,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onKeyDown,
}) {
  return (
    <div
      dir="ltr"
      className="
        relative mx-auto
        flex w-full items-center justify-center
      "
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      {/* Previous Button */}
      <button
        type="button"
        onClick={onPrevious}
        aria-label={labels.previous}
        className={`${navigationButtonClass} left-2 lg:-left-5 lg:h-12 lg:w-12`}
      >
        <ArrowIcon direction="left" />
      </button>

      {/* Slides Container */}
      <div
        className="
          relative
          h-[280px] w-full
          overflow-hidden
          rounded-2xl
          bg-black shadow-xl
          sm:h-[380px]
          md:h-[430px]
          lg:h-[460px]
          lg:w-[94%]
          lg:rounded-3xl
        "
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className={`
              absolute inset-0
              transition-all duration-700 ease-in-out
              ${
                index === current
                  ? "scale-100 opacity-100"
                  : "pointer-events-none scale-[1.03] opacity-0"
              }
            `}
            aria-hidden={index !== current}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 1100px"
              priority={index === 0}
              className="object-cover"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

            {/* Project Information */}
            <div
              dir={isRTL ? "rtl" : "ltr"}
              className="
                absolute inset-x-0 bottom-0
                px-5 pb-7
                text-center
                sm:px-8 sm:pb-9
                md:px-10 md:pb-11
                lg:px-12 lg:pb-12
              "
            >
              <h3 className="text-xl font-black text-[#f1e3cc] sm:text-2xl md:text-4xl lg:text-5xl">
                {project.title}
              </h3>

              <p className="mx-auto mt-2 max-w-2xl text-xs leading-6 text-white/85 sm:mt-3 sm:text-sm sm:leading-7 md:text-base lg:text-lg">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Next Button */}
      <button
        type="button"
        onClick={onNext}
        aria-label={labels.next}
        className={`${navigationButtonClass} right-2 lg:-right-5 lg:h-12 lg:w-12`}
      >
        <ArrowIcon direction="right" />
      </button>
    </div>
  );
}
