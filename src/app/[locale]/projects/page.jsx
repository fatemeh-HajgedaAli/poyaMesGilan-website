"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

import {
  Search,
  ArrowUpLeft,
  ArrowLeft,
  ArrowRight,
  MapPin,
  CalendarDays,
} from "lucide-react";

import { getDictionary } from "@/lib/i18n/index";

// ================= SEARCH INPUT =================

function SearchInput({ value, onChange, placeholder, label, isRTL }) {
  return (
    <div className="relative w-full">
      <Search
        className={`absolute top-1/2 size-4 -translate-y-1/2 text-[var(--color-sand)] ${
          isRTL ? "right-4" : "left-4"
        }`}
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className={`h-12 w-full rounded-full border border-[var(--color-dark)]/10 bg-[var(--color-white)] px-5 text-sm text-[var(--color-dark)] outline-none transition-all duration-300 placeholder:text-[var(--color-dark)]/35 focus:border-[var(--color-sand)] focus:ring-2 focus:ring-[var(--color-sand)]/15 ${
          isRTL ? "pr-11" : "pl-11"
        }`}
      />
    </div>
  );
}

// ================= CATEGORY FILTERS =================

function CategoryFilters({ categories, activeCategory, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {Object.entries(categories).map(([key, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => onChange(key)}
          aria-pressed={activeCategory === key}
          className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
            activeCategory === key
              ? "border-[var(--color-dark)] bg-[var(--color-dark)] text-[var(--color-sand)]"
              : "border-[var(--color-dark)]/10 bg-[var(--color-white)] text-[var(--color-dark)]/65 hover:border-[var(--color-sand)] hover:text-[var(--color-dark)]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

// ================= PROJECT CARD =================

function ProjectCard({ project, locale, isRTL, categories, showProjectLabel }) {
  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-dark)]/10 bg-[var(--color-white)] shadow-[0_5px_25px_rgba(23,34,31,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[var(--color-sand)]/60 hover:shadow-[0_18px_45px_rgba(23,34,31,0.12)]"
    >
      {/* Image */}

      <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-[var(--color-sand-light)]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark)]/50 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Category */}

        <span
          className={`absolute top-3 rounded-full border border-[var(--color-white)]/30 bg-[var(--color-dark)]/65 px-3.5 py-1.5 text-[10px] font-bold text-[var(--color-white)] backdrop-blur-md sm:text-xs ${
            isRTL ? "right-3" : "left-3"
          }`}
        >
          {categories[project.category] || categories.other}
        </span>

        {/* Image Number */}

        <span
          className={`absolute bottom-3 text-xs font-bold text-[var(--color-white)]/80 ${
            isRTL ? "right-4" : "left-4"
          }`}
        >
          {String(project.id).padStart(2, "0")}
        </span>
      </div>

      {/* Card Content */}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Title */}

        <h2 className="line-clamp-1 text-base font-black text-[var(--color-dark)] transition-colors duration-300 group-hover:text-[var(--color-sand)] sm:text-lg">
          {project.title}
        </h2>

        {/* Description */}

        <p className="mt-2 line-clamp-2 min-h-[52px] text-xs leading-6 text-[var(--color-dark)]/60 sm:text-sm sm:leading-7">
          {project.description}
        </p>

        {/* Metadata */}

        <div className="mt-3 flex min-h-7 flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--color-dark)]/10 pt-3 text-[11px] text-[var(--color-dark)]/55 sm:text-xs">
          {project.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="shrink-0 text-[var(--color-sand)]" />
              <span className="line-clamp-1">{project.location}</span>
            </span>
          )}

          {project.year && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays
                size={14}
                className="shrink-0 text-[var(--color-sand)]"
              />
              {project.year}
            </span>
          )}
        </div>

        {/* Card Footer */}

        <div className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-[var(--color-dark)] sm:text-sm">
          <span className="transition-colors duration-300 group-hover:text-[var(--color-sand)]">
            {showProjectLabel}
          </span>

          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-sand)]/40 text-[var(--color-sand)] transition-all duration-300 group-hover:border-[var(--color-dark)] group-hover:bg-[var(--color-dark)] group-hover:text-[var(--color-sand)]">
            <ArrowUpLeft
              size={16}
              className={`transition-transform duration-300 group-hover:-translate-x-0.5 ${
                isRTL ? "" : "rotate-[-90deg]"
              }`}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

// ================= EMPTY STATE =================

function EmptyState({ content, onReset }) {
  return (
    <div className="rounded-2xl border border-[var(--color-dark)]/10 bg-[var(--color-white)] px-5 py-14 text-center">
      <Search className="mx-auto size-8 text-[var(--color-sand)]" />

      <h2 className="mt-5 text-lg font-black text-[var(--color-dark)]">
        {content.noResults}
      </h2>

      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[var(--color-dark)]/60">
        {content.noResultsDescription}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 rounded-full bg-[var(--color-dark)] px-6 py-3 text-xs font-semibold text-[var(--color-sand)] transition hover:bg-[var(--color-sand)] hover:text-[var(--color-dark)]"
      >
        {content.categories.all}
      </button>
    </div>
  );
}

// ================= MAIN PAGE =================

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

  // Filter Projects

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

  // Reset Filters

  const resetFilters = () => {
    setSearch("");
    setActiveCategory("all");
  };

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen bg-[var(--background)] text-[var(--foreground)]"
    >
      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden px-5 pb-7 pt-28 sm:px-8 sm:pb-9 sm:pt-32 lg:px-12 lg:pb-10">
        {/* Decorative Elements */}

        <div className="pointer-events-none absolute -end-32 -top-40 h-80 w-80 rounded-full border border-[var(--color-sand)]/15" />

        <div className="pointer-events-none absolute -end-20 -top-28 h-56 w-56 rounded-full border border-[var(--color-sand)]/15" />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-9 bg-[var(--color-sand)]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--color-sand)] sm:text-xs">
                {content.eyebrow}
              </span>

              <span className="h-px w-9 bg-[var(--color-sand)]" />
            </div>

            <h1 className="text-3xl font-black text-[var(--color-dark)] sm:text-4xl md:text-5xl">
              {content.allProjects}
            </h1>

            <span className="mt-4 h-[3px] w-14 rounded-full bg-[var(--color-sand)]" />

            <p className="mt-4 max-w-2xl text-xs leading-7 text-[var(--color-dark)]/60 sm:text-sm sm:leading-8">
              {content.description}
            </p>
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}

      <section className="px-5 pb-14 sm:px-8 lg:px-12 lg:pb-20">
        <div className="mx-auto max-w-7xl">
          {/* Search + Filters */}

          <div className="mb-7 grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(240px,0.8fr)_2fr]">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder={content.searchPlaceholder}
              label={content.search}
              isRTL={isRTL}
            />

            <CategoryFilters
              categories={categories}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
            />
          </div>

          {/* Results Header */}

          <div className="mb-5 flex items-center justify-between border-b border-[var(--color-dark)]/10 pb-3">
            <span className="text-xs font-semibold text-[var(--color-dark)]/60">
              {content.allProjects}
            </span>

            <span className="text-xs font-bold text-[var(--color-sand)]">
              {new Intl.NumberFormat(
                locale === "fa" ? "fa-IR" : "en-US",
              ).format(filteredProjects.length)}
            </span>
          </div>

          {/* Project Cards */}

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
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
            <EmptyState content={content} onReset={resetFilters} />
          )}

          {/* Back to Home */}

          <div className="mt-10 flex justify-center">
            <Link
              href={`/${locale}#projects`}
              className="group inline-flex items-center gap-3 rounded-full border border-[var(--color-dark)]/15 bg-[var(--color-white)] px-6 py-3 text-xs font-semibold text-[var(--color-dark)] shadow-sm transition-all duration-300 hover:border-[var(--color-dark)] hover:bg-[var(--color-dark)] hover:text-[var(--color-sand)] sm:text-sm"
            >
              <BackIcon
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />

              <span>{content.backToHome}</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
