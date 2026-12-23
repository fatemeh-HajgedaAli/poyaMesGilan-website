import Image from "next/image";
import Link from "@/components/common/DemoLink";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  CalendarDays,
  Layers3,
  CircleDot,
  Check,
} from "lucide-react";

import { getDictionary } from "@/lib/i18n/index";
import { formatNumber } from "@/lib/utils/formatNumber";

export const dynamicParams = false;

export function generateStaticParams({ params } = {}) {
  const locales = params?.locale
    ? [params.locale]
    : ["fa", "en"];

  return locales.flatMap((locale) =>
    getDictionary(locale).projects.items.map((item) => ({
      locale,
      slug: item.slug,
    }))
  );
}

export default async function ProjectDetailsPage({ params }) {
  const { locale, slug } = await params;

  const currentLocale = locale === "en" ? "en" : "fa";
  const isRTL = currentLocale === "fa";

  const dict = getDictionary(currentLocale);
  const content = dict.projects;

  const project = content.items?.find((item) => item.slug === slug);

  if (!project) notFound();

  const category = content.categories?.[project.category];
  const sections = project.detail?.sections || [];

  // Localized number formatter
  const number = (value) =>
    formatNumber(value, currentLocale, {
      minimumIntegerDigits: 2,
    });

  // Project Gallery
  const gallery = Array.isArray(project.gallery)
    ? project.gallery.filter(
        (image) => typeof image === "string" && image.trim() !== "",
      )
    : [];

  // Debug
  console.log("========== PROJECT DEBUG ==========");
  console.log("PROJECT SLUG:", project.slug);
  console.log("PROJECT IMAGE:", project.image);
  console.log("GALLERY COUNT:", gallery.length);
  console.log("GALLERY IMAGES:", gallery);
  console.log("===================================");

  // Project metadata
  const metadata = [
    {
      icon: MapPin,
      label: content.locationLabel,
      value: project.location,
    },
    {
      icon: CalendarDays,
      label: content.yearLabel,
      value: project.year,
    },
    {
      icon: Layers3,
      label: content.categoryLabel,
      value: category,
    },
  ].filter((item) => item.value);

  const placeholderCount = 6;

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]"
    >
      {/* ================= HERO ================= */}

      <section className="relative flex min-h-[680px] items-end overflow-hidden bg-[var(--color-dark)] md:min-h-[850px]">
        <div className="absolute inset-0">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-60"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark)] via-[var(--color-dark)]/70 to-[var(--color-dark)]/20" />

          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-dark)]/60 to-transparent" />
        </div>

        {/* Decorative Elements */}

        <div className="pointer-events-none absolute -end-40 top-20 h-[500px] w-[500px] rounded-full border border-[var(--color-sand)]/10" />

        <div className="pointer-events-none absolute -end-20 top-40 h-[350px] w-[350px] rounded-full border border-[var(--color-sand)]/10" />

        <div className="pointer-events-none absolute bottom-32 end-[15%] hidden h-40 w-40 rounded-full border border-[var(--color-sand)]/10 lg:block" />

        <div className="relative mx-auto flex min-h-[680px] w-full max-w-7xl flex-col justify-center px-5 pb-16 pt-28 md:min-h-[850px] md:px-10 md:pb-24 md:pt-32">
          {/* Breadcrumb */}

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-white)]/50 md:text-sm">
            <Link
              href={`/poyaMesGilan-website/${currentLocale}/`}
              className="transition-colors hover:text-[var(--color-sand)]"
            >
              {dict.common.home}
            </Link>

            <span className="text-[var(--color-sand)]">/</span>

            <Link
              href={`/${currentLocale}/projects`}
              className="transition-colors hover:text-[var(--color-sand)]"
            >
              {content.allProjects}
            </Link>

            <span className="text-[var(--color-sand)]">/</span>

            <span className="max-w-[180px] truncate text-[var(--color-sand)]">
              {project.title}
            </span>
          </div>

          {/* Hero Content */}

          <div className="relative mt-20 max-w-5xl">
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-12 bg-[var(--color-sand)]" />

              <span className="text-xs font-semibold tracking-[0.25em] text-[var(--color-sand)]">
                {content.eyebrow}
              </span>
            </div>

            <h1 className="max-w-5xl text-5xl font-bold leading-[1.25] text-[var(--color-white)] md:text-7xl lg:text-8xl">
              {project.title}
            </h1>

            <p className="mt-8 max-w-2xl text-sm leading-9 text-[var(--color-white)]/65 md:text-lg md:leading-10">
              {project.description}
            </p>

            {category && (
              <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-[var(--color-sand)]/30 bg-[var(--color-white)]/5 px-5 py-3 backdrop-blur-md">
                <Layers3 size={17} className="text-[var(--color-sand)]" />

                <span className="text-sm text-[var(--color-white)]">
                  {category}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-0 h-px w-full bg-gradient-to-r from-transparent via-[var(--color-sand)]/60 to-transparent" />
      </section>

      {/* ================= PROJECT INFORMATION ================= */}

      {metadata.length > 0 && (
        <section className="relative z-10 mx-auto mt-2 max-w-7xl px-5 md:px-10">
          <div className="grid overflow-hidden rounded-b-2xl border border-[var(--color-dark)]/10 bg-[var(--color-white)] shadow-[0_25px_70px_rgba(23,34,31,0.08)] sm:grid-cols-2 lg:grid-cols-3">
            {metadata.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className={`group flex items-center gap-5 p-5 transition-colors duration-300 hover:bg-[var(--color-sand-light)]/50 md:p-7 ${
                    index !== metadata.length - 1
                      ? "border-b border-[var(--color-dark)]/10 sm:border-e sm:border-b-0"
                      : ""
                  }`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-sand-light)] transition-all duration-300 group-hover:bg-[var(--color-dark)] md:h-14 md:w-14">
                    <Icon
                      size={22}
                      strokeWidth={1.6}
                      className="text-[var(--color-dark)] transition-colors group-hover:text-[var(--color-sand)]"
                    />
                  </div>

                  <div className="min-w-0">
                    <span className="mb-2 block text-xs text-[var(--color-dark)]/45">
                      {item.label}
                    </span>

                    <p className="truncate text-sm font-bold text-[var(--color-dark)] md:text-base">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ================= PROJECT OVERVIEW ================= */}

      <section
        id="project-overview"
        className="relative px-5 py-16 md:px-10 md:py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-[var(--color-sand)]" />

              <span className="text-xs font-semibold tracking-[0.2em] text-[var(--color-dark)]/55">
                {number(1)} / {content.projectOverview}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-[1.5] text-[var(--color-dark)] md:text-5xl">
              {content.projectDetails}
            </h2>

            <div className="mt-7 flex items-center gap-3">
              <span className="h-1 w-16 rounded-full bg-[var(--color-dark)]" />
              <span className="h-1 w-6 rounded-full bg-[var(--color-sand)]" />
            </div>
          </div>

          <div className="relative">
            <span className="pointer-events-none absolute -top-14 start-0 select-none text-9xl font-bold leading-none text-[var(--color-dark)]/[0.045]">
              "
            </span>

            <div className="relative border-s-2 border-[var(--color-sand)] ps-7 md:ps-10">
              <p className="text-base leading-9 text-[var(--color-dark)]/70 md:text-lg md:leading-10">
                {project.detail?.introduction || project.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROJECT PROCESS ================= */}

      {sections.length > 0 && (
        <section className="relative overflow-hidden bg-[var(--color-dark)] px-5 py-16 text-[var(--color-white)] md:px-10 md:py-24">
          <div className="pointer-events-none absolute -start-48 top-20 h-[500px] w-[500px] rounded-full bg-[var(--color-sand)]/[0.06] blur-3xl" />

          <div className="pointer-events-none absolute -end-48 bottom-0 h-[450px] w-[450px] rounded-full bg-[var(--color-sand)]/[0.04] blur-3xl" />

          <div className="pointer-events-none absolute end-[10%] top-20 hidden h-64 w-64 rounded-full border border-[var(--color-sand)]/[0.08] lg:block" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <div className="mb-6 flex items-center gap-4">
                  <span className="h-px w-12 bg-[var(--color-sand)]" />

                  <span className="text-xs font-semibold tracking-[0.2em] text-[var(--color-sand)]">
                    {number(2)} / {content.projectDetails}
                  </span>
                </div>

                <h2 className="text-3xl font-bold leading-[1.5] md:text-5xl">
                  {content.projectOverview}
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-8 text-[var(--color-white)]/50 md:text-base">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Timeline */}

            <div className="relative">
              <div className="absolute bottom-8 start-5 top-8 w-px bg-gradient-to-b from-[var(--color-sand)] via-[var(--color-sand)]/40 to-transparent md:start-7" />

              <div className="space-y-6 md:space-y-7">
                {sections.map((section, index) => (
                  <article
                    key={`${project.slug}-process-${index}`}
                    className="group relative grid grid-cols-[40px_1fr] gap-4 md:grid-cols-[56px_1fr] md:gap-8"
                  >
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-sand)]/50 bg-[var(--color-dark)] transition-all duration-500 group-hover:border-[var(--color-sand)] group-hover:bg-[var(--color-sand)] md:h-14 md:w-14">
                      <span className="text-xs font-bold text-[var(--color-sand)] transition-colors group-hover:text-[var(--color-dark)] md:text-sm">
                        {number(index + 1)}
                      </span>
                    </div>

                    <div className="relative overflow-hidden rounded-2xl border border-[var(--color-white)]/10 bg-[var(--color-white)]/[0.035] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--color-sand)]/40 hover:bg-[var(--color-white)]/[0.07] md:p-8">
                      <div className="pointer-events-none absolute -end-12 -top-16 h-40 w-40 rounded-full border border-[var(--color-sand)]/[0.07] transition-transform duration-700 group-hover:scale-125" />

                      <div className="relative">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-sand)]/20 bg-[var(--color-sand)]/[0.07] px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-[var(--color-sand)]">
                            <CircleDot size={12} />
                            {content.projectDetails}
                          </span>

                          <span className="text-xs font-semibold text-[var(--color-white)]/25">
                            {number(index + 1)}
                            {" / "}
                            {number(sections.length)}
                          </span>
                        </div>

                        <h3 className="mb-4 text-xl font-bold leading-relaxed text-[var(--color-white)] md:text-2xl">
                          {section.heading}
                        </h3>

                        <div className="max-w-3xl space-y-3">
                          {section.paragraphs?.map(
                            (paragraph, paragraphIndex) => (
                              <p
                                key={paragraphIndex}
                                className="text-sm leading-8 text-[var(--color-white)]/55 md:text-base md:leading-9"
                              >
                                {paragraph}
                              </p>
                            ),
                          )}
                        </div>

                        <div className="mt-6 flex items-center gap-2 text-xs text-[var(--color-sand)]/70">
                          <Check size={14} />
                          <span>{content.projectOverview}</span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= PROJECT GALLERY ================= */}

      <section className="px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          {/* Gallery Heading */}

          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-6 flex items-center gap-4">
                <span className="h-px w-12 bg-[var(--color-sand)]" />

                <span className="text-xs font-semibold tracking-[0.2em] text-[var(--color-dark)]/55">
                  {number(3)} / {content.eyebrow}
                </span>
              </div>

              <h2 className="text-3xl font-bold text-[var(--color-dark)] md:text-5xl">
                {content.projectGallery}
              </h2>
            </div>

            <span className="text-sm text-[var(--color-dark)]/45">
              {number(gallery.length)}
              {" / "}
              {content.projectGallery}
            </span>
          </div>

          {/* Gallery Images */}

          {gallery.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((image, index) => (
                <div
                  key={`${project.slug}-gallery-${index}`}
                  className={`group relative overflow-hidden rounded-2xl border border-[var(--color-dark)]/10 bg-[var(--color-sand-light)] ${
                    index === 0
                      ? "aspect-[4/3] sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[480px]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${project.title} - ${content.galleryImageAlt || "Gallery image"} ${index + 1}`}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark)]/40 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                  <span className="absolute bottom-5 start-5 z-10 text-sm font-semibold text-white">
                    {number(index + 1)}
                  </span>

                  <div className="absolute bottom-0 start-0 z-20 h-1 w-0 bg-[var(--color-sand)] transition-all duration-500 group-hover:w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: placeholderCount }).map((_, index) => (
                <div
                  key={`${project.slug}-gallery-placeholder-${index}`}
                  className={`group relative flex items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-dark)]/10 bg-[var(--color-sand-light)] ${
                    index === 0
                      ? "aspect-[4/3] sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[480px]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <div className="relative flex flex-col items-center justify-center gap-5 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-dark)]/10 bg-[var(--color-white)]/60 text-[var(--color-dark)]/35">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="3" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="m21 15-5-5L5 21" />
                      </svg>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[var(--color-dark)]/50">
                        {currentLocale === "fa"
                          ? "تصویر پروژه"
                          : "PROJECT IMAGE"}
                      </p>

                      <span className="mt-2 block text-xs text-[var(--color-dark)]/30">
                        {number(index + 1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
