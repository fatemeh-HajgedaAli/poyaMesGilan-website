
import Image from "next/image";
import { getAboutPage } from "@/features/about-page/about-page.service.js";
import { formatNumber } from "@/lib/utils/formatNumber";

export default async function AboutPage({ params }) {
  const { locale } = await params;

  const currentLocale = locale === "en" ? "en" : "fa";
  const isFa = currentLocale === "fa";

  const aboutPage = getAboutPage();

  const companyName = aboutPage.company.name[currentLocale];
  const tagline = aboutPage.company.tagline[currentLocale];

  const text = {
    ...aboutPage.content,
    title: aboutPage.content.title[currentLocale],
    description: aboutPage.content.description[currentLocale],
    companyDescription:
      aboutPage.content.companyDescription[currentLocale],
    imageAlt: aboutPage.content.imageAlt[currentLocale],
    imageCaption: aboutPage.content.imageCaption[currentLocale],
    stats: aboutPage.stats.items
      .slice()
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((stat) => ({
        ...stat,
        label: stat.label[currentLocale],
      })),
  };

  const statsTitle = aboutPage.stats.title[currentLocale];

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      lang={currentLocale}
      className="min-h-screen overflow-hidden bg-[#f8f8f6] text-[#111c20]"
    >
      {/* ───────────── About hero ───────────── */}
      <section className="relative mx-auto max-w-[1600px] px-6 pb-20 pt-32 sm:px-10 md:pb-28 md:pt-40 lg:px-16">
        {/* Outlined watermark */}
        <span
          aria-hidden="true"
          dir="ltr"
          className="pointer-events-none absolute inset-x-0 top-24 select-none text-right
           text-[12vw] font-black leading-none
           text-transparent opacity-[0.20] md:top-27 top-36"
          style={{ WebkitTextStroke: "1.5px #b49b70" }}
        >
          POYA MES GILAN
        </span>

        {/* Soft copper glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-40 top-40 h-[480px] w-[480px] rounded-full bg-[#c98a4b]/15 blur-[110px]"
        />

        <div className="relative grid items-center gap-20 lg:grid-cols-[1fr_0.85fr] lg:gap-24">
          {/* ── Text ── */}
          <div className="relative z-10">
            <div className="relative">
              {/* Breadcrumb */}
              <nav
                aria-label={isFa ? "مسیر صفحه" : "Breadcrumb"}
                className="relative z-10 mb-12 flex flex-wrap items-center gap-3 text-xs font-medium sm:text-sm"
              >
                <a
                  href={`/${currentLocale}#about`}
                  className="text-[#899496] transition-colors duration-300 hover:text-[#b87333]"
                >
                  {isFa ? "صفحه اصلی" : "Home"}
                </a>

                <span aria-hidden="true" className="text-[#b87333]/50">
                  /
                </span>

                <span aria-current="page" className="text-[#a58b60]">
                  {isFa ? "درباره ما" : "About Us"}
                </span>
              </nav>
            </div>

            <h1 className="mt-7 max-w-2xl text-4xl font-black leading-[1.5] tracking-tight text-[#111c20] sm:text-5xl md:text-6xl lg:text-7xl">
              {text.title}
            </h1>

            {/* Copper wire divider */}
            <div className="mt-8 flex items-center" aria-hidden="true">
              <span className="h-3 w-3 rounded-full border-2 border-[#b87333] bg-[#f8f8f6]" />
              <span className="h-[2px] w-32 bg-gradient-to-r from-[#b87333] via-[#e0b27a] to-transparent" />
            </div>

            <p className="mt-9 max-w-2xl text-base font-semibold leading-9 text-[#26373b] md:text-lg md:leading-10">
              {text.description}
            </p>

            <p className="mt-5 max-w-2xl text-sm font-light leading-9 text-[#687477] md:text-base md:leading-10">
              {text.companyDescription}
            </p>

            {/* Signature */}
            <div className="mt-12 inline-flex items-center gap-4 rounded-full border border-[#b49b70]/40 bg-white/70 py-2 pe-7 ps-2 shadow-[0_10px_30px_rgba(7,21,26,0.06)] backdrop-blur">
              <div>
                <p className="text-sm font-bold text-[#111c20]">
                  {companyName}
                </p>

                <p className="mt-0.5 text-xs font-light text-[#849092]">
                  {tagline}
                </p>
              </div>
            </div>
          </div>

          {/* ── Image: copper-pipe cross-section ── */}
          <div className="relative mx-auto w-full max-w-[520px] px-6 py-6 lg:ms-auto lg:me-0">
            {/* Concentric rings */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-t-[999px] rounded-b-[36px] border border-[#b87333]/70"
            />

            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-t-[999px] rounded-b-[48px] border border-[#b87333]/60"
            />

            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-t-[999px] rounded-b-[60px] border border-[#b87333]/15"
            />

            <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-[#07151a] shadow-[0_40px_90px_rgba(7,21,26,0.28)]">
              <Image
                src={text.image}
                alt={text.imageAlt || (isFa ? "تصویر شرکت" : "Company")}
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07151a]/85 via-[#07151a]/10 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-7 text-center">
                <span className="text-[10px] font-medium tracking-[0.35em] text-[#f3d9a8]/80">
                  POYA MES GILAN
                </span>

                <p className="mt-2 text-lg font-bold text-white">
                  {text.imageCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── Stats: the copper line ───────────── */}
      <section className="relative isolate mx-5 mb-20 overflow-hidden rounded-[32px] bg-[#07151a] px-5 py-16 sm:mx-8 sm:rounded-[40px] sm:px-10 md:mx-12 md:mb-28 md:py-20 lg:mx-16">
        {/* Dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1.5px)",
            backgroundSize: "24px 24px",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 90% at 50% 100%, #000 5%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 90% 90% at 50% 100%, #000 5%, transparent 100%)",
          }}
        />

        {/* Golden bottom glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[60%]"
          style={{
            background:
              "radial-gradient(ellipse 55% 80% at 50% 100%, rgba(255,205,135,0.35) 0%, rgba(214,160,90,0.12) 40%, transparent 75%)",
          }}
        />

        {/* Heading */}
        <div className="mb-16 flex flex-col items-center text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#c98a4b]">
            POYA MES GILAN
          </span>

          <h2 className="mt-4 text-2xl font-black text-white sm:text-4xl">
            {statsTitle}
          </h2>

          <span className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-transparent via-[#f3d9a8] to-transparent" />
        </div>

        {/* Stats on a copper wire */}
        <div className="relative">
          <div className="relative grid grid-cols-2 lg:grid-cols-4">
            {text.stats.map((stat, index) => (
              <div
                key={stat.id}
                className={`group relative flex flex-col items-center px-3 text-center
                  ${index % 2 === 0 ? "border-e border-[#c98a4b]/25" : ""}
                  ${index < 2 ? "border-b border-[#c98a4b]/25 pb-10" : "pt-10"}
                  lg:border-b-0 lg:py-0
                  ${
                    index !== text.stats.length - 1
                      ? "lg:border-e lg:border-[#c98a4b]/25"
                      : "lg:border-e-0"
                  }
                `}
              >
                <span className="mt-5 block bg-gradient-to-b from-[#f3d9a8] to-[#c98a4b] bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl md:text-6xl transition-transform duration-500 group-hover:scale-110">
                  {formatNumber(stat.value, currentLocale)}
                </span>

                <p className="mx-auto mt-4 max-w-[14rem] text-xs font-light leading-6 text-white/70 sm:text-sm md:text-base">
                  {stat.label}
                </p>

                <span
                  aria-hidden="true"
                  className="mt-6 h-px w-8 bg-gradient-to-r from-transparent via-[#c98a4b]/70 to-transparent lg:hidden"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
