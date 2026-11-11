import { formatNumber } from "@/lib/utils/formatNumber";

export default function ProjectsIndicators({
  projects,
  current,
  total,
  locale,
  paused,
  labels,
  onSelect,
}) {
  return (
    <>
      {/* Slide Indicators */}
      <div
        className="mx-auto mt-5 flex items-center justify-center gap-3"
        dir="ltr"
      >
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`${labels.showProject} ${formatNumber(
              index + 1,
              locale,
            )}`}
            aria-current={index === current ? "true" : undefined}
            className={`
              h-2 rounded-full
              transition-all duration-500
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#1a1226]
              ${
                index === current
                  ? "w-10 bg-[#1a1226]"
                  : "w-2 bg-gray-400 hover:bg-gray-600"
              }
            `}
          />
        ))}
      </div>

      {/* Progress Bar */}
      {total > 1 && (
        <div
          className="mx-auto mt-4 h-1 max-w-[160px] overflow-hidden rounded-full bg-gray-300"
          aria-hidden="true"
        >
          <div
            key={current}
            className={`
              h-full w-full origin-left rounded-full
              bg-[#1a1226]
              ${paused ? "" : "animate-projects-progress"}
            `}
          />
        </div>
      )}

      {/* Slide Counter */}
      <p
        dir="ltr"
        className="mt-3 text-center text-xs font-medium tracking-widest text-gray-500"
      >
        {formatNumber(current + 1, locale)} {labels.counterSeparator} /{" "}
        {formatNumber(total, locale)}
      </p>
    </>
  );
}
