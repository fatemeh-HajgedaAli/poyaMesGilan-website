import Link from "@/components/common/DemoLink";
import { formatNumber } from "@/lib/utils/formatNumber";
import { ArrowLeft } from "lucide-react";

export default function ProjectsIndicators({
  projects,
  current,
  total,
  locale,
  paused,
  labels,
  onSelect,
}) {
  const isRTL = locale === "fa";

  return (
    <div className="-mt-8 flex flex-col items-center gap-5 lg:mt-8">
      {/* Show All Projects */}
      <Link
        href={`/${locale}/projects`}
        className="
          group inline-flex items-center justify-center gap-2
          rounded-full border border-[#17221f]/15
          bg-white/60 px-5 py-2.5
          text-xs font-medium text-[#17221f]
          shadow-sm backdrop-blur-sm
          transition-all duration-300
          hover:border-[#17221f]
          hover:bg-[#17221f]
          hover:!text-white
          sm:px-6 sm:py-3 sm:text-sm
        "
      >
        <span>{labels.allProjects}</span>

        <ArrowLeft
          className={`
            size-4 transition-transform duration-300
            group-hover:-translate-x-1
            ${isRTL ? "" : "rotate-180"}
          `}
          aria-hidden="true"
        />
      </Link>
      {/* Slide Indicators */}
      <div className="flex items-center justify-center gap-3" dir="ltr">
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
    </div>
  );
}
