import Link from "@/components/common/DemoLink";
import Image from "next/image";

import { ArrowUpLeft, MapPin, CalendarDays, Building2 } from "lucide-react";

import { formatNumber } from "@/lib/utils/formatNumber";

// ================= PROJECT CARD =================

function ProjectCard({ project, locale, isRTL, categories, showProjectLabel }) {
  const hasImage =
    typeof project.image === "string" && project.image.trim().length > 0;

  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className="
        group relative flex h-full min-w-0 flex-col
        overflow-hidden rounded-2xl
        border border-[var(--color-dark)]/10
        bg-[var(--color-white)]
        shadow-[0_4px_20px_rgba(23,34,31,0.05)]
        transition-all duration-500 ease-out
        hover:-translate-y-2
        hover:border-[var(--color-sand)]
        hover:shadow-[0_20px_45px_rgba(23,34,31,0.13)]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[var(--color-sand)]
      "
    >
      {/* Image */}
      <div
        className="
          relative aspect-[16/9] shrink-0
          overflow-hidden
          bg-[var(--color-sand-light)]
        "
      >
        {hasImage ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="
              (max-width: 640px) 100vw,
              (max-width: 1024px) 50vw,
              33vw
            "
            className="
              object-cover
              transition-transform duration-700
              ease-out
              group-hover:scale-110
            "
          />
        ) : (
          <div
            className="
              flex h-full w-full items-center justify-center
              bg-gradient-to-br
              from-[var(--color-sand-light)]
              to-[var(--color-white)]
            "
          >
            <Building2
              size={54}
              strokeWidth={1}
              className="text-[var(--color-dark)]/25"
            />
          </div>
        )}

        {/* Image Overlay */}
        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-[var(--color-dark)]/80
            via-[var(--color-dark)]/10
            to-transparent
            opacity-70
            transition-opacity duration-500
            group-hover:opacity-100
          "
        />

        {/* Top Category */}
        <span
          className={`
            absolute top-4
            rounded-full
            border border-white/25
            bg-[var(--color-dark)]/75
            px-4 py-2
            text-[10px] font-bold
            text-white backdrop-blur-md
            transition-colors duration-300
            group-hover:bg-[var(--color-sand)]
            group-hover:text-[var(--color-dark)]
            sm:text-xs
            ${isRTL ? "right-4" : "left-4"}
          `}
        >
          {categories[project.category] || categories.other}
        </span>

        {/* Project Number */}
        <span
          className={`
            absolute bottom-4
            font-mono text-sm font-semibold
            tracking-widest text-white/90
            ${isRTL ? "right-5" : "left-5"}
          `}
        >
          {formatNumber(project.id, locale, {
            minimumIntegerDigits: 2,
            useGrouping: false,
          })}
        </span>

        {/* Hover Decoration */}
        <div
          className="
            absolute bottom-0 left-0
            h-[3px] w-0
            bg-[var(--color-sand)]
            transition-all duration-700
            group-hover:w-full
          "
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Title */}
        <h2
          className="
            line-clamp-1
            text-base font-extrabold
            leading-relaxed
            text-[var(--color-dark)]
            transition-colors duration-300
            group-hover:text-[#9b8255]
            sm:text-lg
          "
        >
          {project.title}
        </h2>

        {/* Description */}
        <p
          className="
            mt-3 line-clamp-2
            min-h-[52px]
            text-xs leading-7
            text-[var(--color-dark)]/65
            transition-colors duration-300
            group-hover:text-[var(--color-dark)]/85
            sm:text-sm sm:leading-7
          "
        >
          {project.description}
        </p>

        {/* Metadata */}
        <div
          className="
            mt-4 flex min-h-9 flex-wrap
            items-center gap-x-5 gap-y-2
            border-t border-[var(--color-dark)]/10
            pt-4
            text-[11px]
            text-[var(--color-dark)]/60
            sm:text-xs
          "
        >
          {project.location && (
            <span className="inline-flex min-w-0 items-center gap-2">
              <MapPin size={15} className="shrink-0 text-[#a88d5d]" />

              <span className="line-clamp-1">{project.location}</span>
            </span>
          )}

          {project.year && (
            <span className="inline-flex items-center gap-2">
              <CalendarDays size={15} className="shrink-0 text-[#a88d5d]" />

              {formatNumber(project.year, locale)}
            </span>
          )}
        </div>

        {/* Footer */}
        <div
          className="
            mt-auto flex items-center justify-between
            pt-5
          "
        >
          <span
            className="
              text-xs font-bold
              text-[var(--color-dark)]
              transition-colors duration-300
              group-hover:text-[#9b8255]
              sm:text-sm
            "
          >
            {showProjectLabel}
          </span>

          <span
            className="
              flex size-10 shrink-0 items-center justify-center
              rounded-full
              border border-[var(--color-sand)]/70
              bg-[var(--color-sand-light)]/40
              text-[var(--color-dark)]
              transition-all duration-300
              group-hover:border-[var(--color-dark)]
              group-hover:bg-[var(--color-dark)]
              group-hover:text-[var(--color-sand)]
              group-hover:shadow-lg
            "
          >
            <ArrowUpLeft
              size={18}
              className={`
                transition-transform duration-300
                group-hover:-translate-x-0.5
                group-hover:-translate-y-0.5
                ${isRTL ? "" : "rotate-[-90deg]"}
              `}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
