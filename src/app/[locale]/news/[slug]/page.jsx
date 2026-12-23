import Image from "next/image";
import Link from "@/components/common/DemoLink";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
} from "lucide-react";

import { getDictionary } from "@/lib/i18n/index";

const SUPPORTED_LOCALES = ["fa", "en"];

export const dynamicParams = false;

export function generateStaticParams({ params } = {}) {
  const locales = params?.locale
    ? [params.locale]
    : ["fa", "en"];

  return locales.flatMap((locale) =>
    getDictionary(locale).news.items.map((item) => ({
      locale,
      slug: item.slug,
    }))
  );
}

function getArticle(locale, slug) {
  if (!SUPPORTED_LOCALES.includes(locale)) {
    return null;
  }

  const dict = getDictionary(locale);

  return {
    dict,
    article: dict.news.items.find((item) => item.slug === slug),
  };
}

// SEO Metadata
export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const result = getArticle(locale, slug);

  if (!result?.article) {
    return {
      title: "News Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { article } = result;

  return {
    title: article.title,
    description: article.excerpt,
   alternates: {
  canonical: `https://fatemeh-hajgedaali.github.io/poyaMesGilan-website/${locale}/${article.href}/`,
},
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [
        {
          url: article.image,
          alt: article.title,
        },
      ],
      type: "article",
      publishedTime: article.dateTime,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default async function NewsDetailPage({ params }) {
  const { locale, slug } = await params;
  const result = getArticle(locale, slug);

  if (!result?.article) {
    notFound();
  }

  const { dict, article } = result;
  const isRTL = locale === "fa";

  const relatedNews = dict.news.items.filter((item) => item.id !== article.id);

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;
  const DirectionIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen overflow-hidden bg-[#f3eee4] text-[#17221f]"
    >
      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden
       bg-[#17221f] px-5 pb-24 pt-8 text-white sm:px-8 lg:px-12 lg:pb-36 lg:pt-12">
        {/* Decorative elements */}

        <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#d9c9a6]/10" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-[#d9c9a6]/10" />
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-[#c49a6c]/[0.06] blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          {/* Article heading */}

          <div className="max-w-4xl mt-12">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-10 bg-[#c49a6c]" />

              <span className="rounded-full border border-[#d9c9a6]/20 bg-[#d9c9a6]/10 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#d9c9a6]">
                {dict.news.category}
              </span>
            </div>

            <h1
              className="
                text-2xl font-bold leading-[1.9]
                text-white
                sm:text-3xl sm:leading-[1.8]
                md:text-4xl
                lg:text-5xl lg:leading-[1.7]
              "
            >
              {article.title}
            </h1>

            <p className="mt-7 max-w-3xl text-sm leading-9 text-white/60 sm:text-base sm:leading-10">
              {article.excerpt}
            </p>

            {/* Article metadata */}

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-xs text-white/55 sm:text-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d9c9a6]/20 bg-[#d9c9a6]/10">
                  <CalendarDays size={16} className="text-[#d9c9a6]" />
                </span>

                <time dateTime={article.dateTime}>{article.date}</time>
              </div>

              <span className="h-1 w-1 rounded-full bg-[#c49a6c]" />

              <div className="flex items-center gap-2">
                <Clock3 size={16} className="text-[#d9c9a6]" />
                <span>{dict.news.category}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURED IMAGE ================= */}

      <section className="relative z-10 -mt-10 px-4 sm:-mt-16 sm:px-8 lg:-mt-24 lg:px-12">
        <div
          className="
            relative mx-auto aspect-[16/10] max-w-6xl
            overflow-hidden rounded-2xl
            border-[5px] border-white
            bg-[#17221f]
            shadow-[0_25px_80px_rgba(23,34,31,0.18)]
            sm:aspect-[16/9] sm:rounded-3xl
            sm:border-[8px]
            lg:aspect-[2/1]
          "
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            className="
              object-cover
              transition-transform duration-1000
              hover:scale-[1.025]
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#17221f]/30 via-transparent to-transparent" />
        </div>
      </section>

      {/* ================= ARTICLE CONTENT ================= */}

      <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <article className="mx-auto max-w-3xl">
          {/* Introduction */}

          <div className="relative mb-16 overflow-hidden rounded-2xl border border-[#c49a6c]/20 bg-white/70 p-7 shadow-sm sm:p-10">
            <span className="absolute -end-8 -top-12 text-[150px] font-serif leading-none text-[#c49a6c]/[0.07]">
              “
            </span>

            <div className="relative">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#c49a6c]" />
                <span className="text-xs font-semibold tracking-[0.18em] text-[#a88a5e]">
                  {dict.news.brand}
                </span>
              </div>

              <p className="text-base font-medium leading-[2.2] text-[#17221f] sm:text-xl">
                {article.content.introduction}
              </p>
            </div>
          </div>

          {/* Article sections */}

          <div className="space-y-16">
            {article.content.sections.map((section, index) => (
              <section key={section.heading}>
                <div className="mb-7 flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#17221f] text-sm font-semibold tracking-wider text-[#d9c9a6] shadow-lg">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="h-px flex-1 bg-[#17221f]/10" />

                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#b69a6b]">
                    {dict.news.brand}
                  </span>
                </div>

                <h2 className="mb-7 text-xl font-bold leading-[1.9] text-[#17221f] sm:text-2xl">
                  {section.heading}
                </h2>

                <div className="space-y-6">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="
                        text-sm leading-[2.4]
                        text-[#17221f]/75
                        sm:text-base sm:leading-[2.3]
                      "
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Conclusion */}

          <div className="relative mt-20 overflow-hidden rounded-3xl bg-[#17221f] p-8 text-white shadow-xl sm:p-12">
            <div className="pointer-events-none absolute -bottom-24 -end-20 h-72 w-72 rounded-full border border-[#d9c9a6]/10" />
            <div className="pointer-events-none absolute -bottom-16 -end-12 h-52 w-52 rounded-full border border-[#d9c9a6]/10" />

            <div className="relative">
              <div className="mb-7 flex items-center gap-3">
                <span className="h-px w-9 bg-[#c49a6c]" />

                <span className="text-xs font-semibold tracking-[0.2em] text-[#d9c9a6]">
                  {dict.news.brand}
                </span>
              </div>

              <p className="text-sm leading-[2.4] text-white/75 sm:text-base">
                {article.content.conclusion}
              </p>

              <div className="mt-9 h-px w-20 bg-[#c49a6c]" />
            </div>
          </div>

          {/* Back to news */}

          <div className="mt-14 flex justify-center">
            <Link
              href={`/poyaMesGilan-website/${locale}/#news`}
              className="
                group inline-flex items-center gap-3
                rounded-full border border-[#17221f]/15
                px-7 py-4
                text-sm font-semibold text-[#17221f]
                transition-all duration-300
                hover:border-[#17221f]
                hover:bg-[#17221f]
                hover:!text-white
              "
            >
              <BackIcon
                size={17}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />

              {dict.news.backToNews}
            </Link>
          </div>
        </article>
      </section>

      {/* ================= RELATED NEWS ================= */}

      {relatedNews.length > 0 && (
        <section className="border-t border-[#17221f]/10 bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-6xl">
            {/* Section heading */}

            <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#c49a6c]" />

                  <span className="text-xs font-semibold tracking-[0.2em] text-[#b69a6b]">
                    {dict.news.relatedEyebrow}
                  </span>
                </div>

                <h2 className="text-2xl font-bold leading-relaxed text-[#17221f] sm:text-3xl">
                  {dict.news.relatedTitle}
                </h2>
              </div>

              <span className="hidden h-px flex-1 bg-[#17221f]/10 sm:mb-3 sm:ms-10 sm:block" />
            </div>

            {/* News cards */}

            <div className="grid gap-7 md:grid-cols-2">
              {relatedNews.map((item) => (
                <Link
                  key={item.id}
                  href={`/${locale}/${item.href}`}
                  className="
                    group overflow-hidden
                    rounded-2xl border border-[#17221f]/[0.06]
                    bg-[#f3eee4]
                    transition-all duration-500
                    hover:-translate-y-2
                    hover:shadow-[0_20px_50px_rgba(23,34,31,0.12)]
                  "
                >
                  {/* Card image */}

                  <div className="relative aspect-[16/9] overflow-hidden bg-[#17221f]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="
                        object-cover
                        transition-transform duration-700
                        group-hover:scale-110
                      "
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#17221f]/40 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                    <span className="absolute bottom-5 start-5 rounded-full border border-white/20 bg-[#17221f]/60 px-4 py-2 text-[11px] text-white backdrop-blur-md">
                      {dict.news.category}
                    </span>
                  </div>

                  {/* Card content */}

                  <div className="flex items-center justify-between gap-5 p-6 sm:p-7">
                    <div className="min-w-0">
                      <time
                        dateTime={item.dateTime}
                        className="mb-4 flex items-center gap-2 text-xs text-[#17221f]/50"
                      >
                        <CalendarDays size={14} />
                        {item.date}
                      </time>

                      <h3 className="line-clamp-2 text-sm font-bold leading-8 text-[#17221f] transition-colors duration-300 group-hover:text-[#a88a5e] sm:text-base">
                        {item.title}
                      </h3>
                    </div>

                    <span
                      className="
                        flex h-12 w-12 shrink-0
                        items-center justify-center
                        rounded-xl bg-[#17221f]
                        !text-white
                        transition-all duration-300
                        group-hover:bg-[#c49a6c]
                        group-hover:text-[#17221f]
                      "
                    >
                      <DirectionIcon size={20} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
