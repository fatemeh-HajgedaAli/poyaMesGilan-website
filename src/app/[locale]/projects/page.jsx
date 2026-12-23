"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "@/components/common/DemoLink";
import { useParams } from "next/navigation";

import {
  Search,
  ArrowUpLeft,
  ArrowLeft,
  ArrowRight,
  MapPin,
  CalendarDays,
  Building2,
} from "lucide-react";

import { getDictionary } from "@/lib/i18n/index";

// ======================================================
// PROJECT CARD
// ======================================================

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
      {/* Project Image */}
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
            alt={project.title || ""}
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

        {/* Category */}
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
          {String(project.id).padStart(2, "0")}
        </span>

        {/* Bottom Accent */}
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

      {/* Card Content */}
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

              {project.year}
            </span>
          )}
        </div>

        {/* Card Footer */}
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
            {isRTL ? (
              <ArrowUpLeft
                size={18}
                className="
                  transition-transform duration-300
                  group-hover:-translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />
            ) : (
              <ArrowUpLeft
                size={18}
                className="
                  rotate-90
                  transition-transform duration-300
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                "
              />
            )}
          </span>
        </div>
      </div>
    </Link>
  );
}

// ======================================================
// EMPTY STATE
// ======================================================

function EmptyState({ content, onReset, isRTL }) {
  const ResetIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div
      className="
        relative overflow-hidden
        rounded-3xl
        border border-[var(--color-sand)]/40
        bg-[var(--color-white)]
        px-5 py-16 text-center
        shadow-[0_10px_35px_rgba(23,34,31,0.04)]
        sm:py-20
      "
    >
      {/* Decoration */}
      <div
        className="
          pointer-events-none absolute
          -right-16 -top-16
          size-48 rounded-full
          border border-[var(--color-sand)]/25
        "
      />

      <div
        className="
          mx-auto flex size-16 items-center justify-center
          rounded-2xl
          bg-[var(--color-sand-light)]
          text-[var(--color-dark)]
        "
      >
        <Search size={27} strokeWidth={1.5} />
      </div>

      <h2
        className="
          mt-6 text-lg font-extrabold
          text-[var(--color-dark)]
          sm:text-xl
        "
      >
        {content.noResults}
      </h2>

      <p
        className="
          mx-auto mt-3 max-w-md
          text-xs leading-8
          text-[var(--color-dark)]/60
          sm:text-sm
        "
      >
        {content.noResultsDescription}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="
          group mt-7 inline-flex
          items-center justify-center gap-3
          rounded-full
          bg-[var(--color-dark)]
          px-7 py-3.5
          text-xs font-bold
          text-[var(--color-sand)]
          transition-all duration-300
          hover:bg-[var(--color-sand)]
          hover:text-[var(--color-dark)]
          hover:shadow-lg
          sm:text-sm
        "
      >
        {content.categories.all}

        <ResetIcon
          size={15}
          className={`
            transition-transform duration-300
            ${
              isRTL ? "group-hover:translate-x-1" : "group-hover:-translate-x-1"
            }
          `}
        />
      </button>
    </div>
  );
}

// ======================================================
// MAIN PROJECTS PAGE
// ======================================================

export default function ProjectsPage() {
  const params = useParams();

  const locale = params?.locale === "en" ? "en" : "fa";

  const isRTL = locale === "fa";

  const dict = getDictionary(locale);

  const content = dict.projects;

  const projects = content.items || [];

  const categories = content.categories || {};

  const [search, setSearch] = useState("");

  const [activeCategory, setActiveCategory] = useState("all");

  // ====================================================
  // FILTER PROJECTS
  // ====================================================

  const filteredProjects = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase(locale);

    return projects.filter((project) => {
      const searchableFields = [
        project.title,
        project.description,
        project.location,
        project.year,
      ];

      const matchesSearch =
        !normalizedSearch ||
        searchableFields.some((field) =>
          String(field || "")
            .toLocaleLowerCase(locale)
            .includes(normalizedSearch),
        );

      const matchesCategory =
        activeCategory === "all" || project.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [projects, search, activeCategory, locale]);

  // ====================================================
  // RESET FILTERS
  // ====================================================

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("all");
  };

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      className="
        min-h-screen
        bg-[var(--background)]
        text-[var(--foreground)]
      "
    >
      {/* ==================================================
          HERO
      ================================================== */}

      <section
        className="
          isolate relative overflow-hidden
          px-5 pb-12 pt-28
          sm:px-8 sm:pb-14 sm:pt-32
          lg:px-12 lg:pb-16
        "
      >
        {/* Decorative Elements */}
        <div
          className="
            pointer-events-none absolute
            -end-32 -top-40
            size-80 rounded-full
            border border-[var(--color-sand)]/20
          "
        />

        <div
          className="
            pointer-events-none absolute
            -end-20 -top-28
            size-56 rounded-full
            border border-[var(--color-sand)]/20
          "
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[var(--color-sand)]" />

              <span
                className="
                  text-[10px] font-bold
                  tracking-[0.25em]
                  text-[#a88d5d]
                  sm:text-xs
                "
              >
                {content.eyebrow}
              </span>

              <span className="h-px w-10 bg-[var(--color-sand)]" />
            </div>

            {/* Title */}
            <h1
              className="
                text-3xl font-black
                leading-tight tracking-tight
                text-[var(--color-dark)]
                sm:text-4xl
                md:text-5xl
                lg:text-[56px]
              "
            >
              {content.allProjects}
            </h1>

            {/* Accent */}
            <span
              className="
                mt-6 h-[3px] w-16
                rounded-full
                bg-[var(--color-sand)]
              "
            />

            {/* Description */}
            <p
              className="
                mt-6 max-w-2xl
                text-xs leading-8
                text-[var(--color-dark)]/65
                sm:text-sm sm:leading-9
                lg:text-base
              "
            >
              {content.description}
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================
          PROJECTS
      ================================================== */}

      <section
        className="
          px-5 pb-14
          sm:px-8
          lg:px-12 lg:pb-20
        "
      >
        <div className="mx-auto max-w-7xl">
          {/* Results Header */}
          <div
            className="
              mb-6 flex items-center justify-between
              border-b border-[var(--color-dark)]/10
              pb-4
            "
          >
            <span
              className="
                text-xs font-semibold
                text-[var(--color-dark)]/65
                sm:text-sm
              "
            >
              {content.allProjects}
            </span>

            <span
              className="
                rounded-full
                bg-[var(--color-sand-light)]
                px-3 py-1.5
                text-xs font-bold
                text-[var(--color-dark)]
              "
            >
              {new Intl.NumberFormat(
                locale === "fa" ? "fa-IR" : "en-US",
              ).format(filteredProjects.length)}
            </span>
          </div>

          {/* Project Cards */}
          {filteredProjects.length > 0 ? (
            <div
              className="
                grid grid-cols-1
                items-stretch
                gap-5
                sm:grid-cols-2
                lg:grid-cols-3 lg:gap-7
              "
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  locale={locale}
                  isRTL={isRTL}
                  categories={categories}
                  showProjectLabel={content.showProject}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              content={content}
              onReset={resetFilters}
              isRTL={isRTL}
            />
          )}

          {/* Back to Home */}
          <div className="mt-12 flex justify-center">
            <Link
              href={`/poyaMesGilan-website/${locale}/#projects`}
              className="
                group inline-flex
                items-center justify-center gap-3
                rounded-full
                border border-[var(--color-dark)]/15
                bg-[var(--color-white)]
                px-7 py-3.5
                text-xs font-semibold
                text-[var(--color-dark)]
                shadow-sm
                transition-all duration-300
                hover:border-[var(--color-dark)]
                hover:bg-[var(--color-dark)]
                hover:!text-[var(--color-sand)]
                hover:shadow-lg
                sm:text-sm
              "
            >
              <BackIcon
                size={16}
                className={`
                  transition-transform duration-300
                  ${
                    isRTL
                      ? "group-hover:translate-x-1"
                      : "group-hover:-translate-x-1"
                  }
                `}
              />

              <span>{content.backToHome}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
