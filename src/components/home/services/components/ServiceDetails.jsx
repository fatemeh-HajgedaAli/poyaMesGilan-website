import Image from "next/image";
import Link from "next/link";
import FeatureCarousel from "@/components/home/services/components/FeatureCarousel";
7;
export default function ServiceDetails({ service, locale }) {
  const isFa = locale === "fa";

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className="min-h-screen overflow-hidden bg-[#efe6d3] text-[var(--foreground)]"
    >
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[var(--color-dark)] px-6 pb-20 pt-32 text-white sm:pb-24 sm:pt-36">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_10%,rgba(217,201,166,0.16),transparent_35%),radial-gradient(ellipse_at_10%_90%,rgba(217,201,166,0.10),transparent_35%),linear-gradient(135deg,#17221f,#1c2229_55%,#121b18)]" />

        <div className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(217,201,166,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(217,201,166,0.5)_1px,transparent_1px)] [background-size:70px_70px]" />

        <div className="absolute -right-40 -top-40 h-[400px] w-[400px] rounded-full bg-[var(--color-sand)]/10 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[var(--color-sand)]/15 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href={`/${locale}`}
            className="mb-8 inline-flex items-center gap-3 text-sm text-[var(--color-sand)]/70 transition hover:text-white"
          >
            <span>{isFa ? "صفحه اصلی" : "Home"}</span>
            <span className="text-[var(--color-sand)]/40">/</span>
            <span>{isFa ? "خدمات" : "Services"}</span>
          </Link>

          <div className="max-w-4xl">
            <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--color-sand)]/25 bg-white/[0.04] px-5 py-2 text-xs tracking-widest text-[var(--color-sand)] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sand)]" />
              {isFa ? "خدمات تخصصی" : "OUR SERVICES"}
            </span>

            <h1 className="mb-5 text-4xl font-extrabold leading-[1.5] tracking-tight sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>

            <p className="max-w-2xl text-base leading-8 text-white/60 sm:text-lg sm:leading-9">
              {service.detail.subtitle}
            </p>

            <div className="mt-8 h-px w-28 bg-gradient-to-r from-[var(--color-sand)] to-transparent" />
          </div>
        </div>

        {/* Decorative circle */}
        <div className="pointer-events-none absolute -bottom-32 -left-20 hidden h-72 w-72 rounded-full border border-[var(--color-sand)]/10 lg:block">
          <div className="absolute inset-8 rounded-full border border-[var(--color-sand)]/10" />
          <div className="absolute inset-16 rounded-full border border-[var(--color-sand)]/10" />
        </div>
      </section>

      {/* Introduction */}
      <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#ffffff_0%,#efe6d3_55%,#f8f7f3_100%)] px-6 py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-40 top-0 -z-10 h-80 w-80 rounded-full bg-[var(--color-sand)]/20 blur-[100px]" />

        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <span className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[var(--color-dark-2)]">
              <span className="h-px w-10 bg-[var(--color-sand)]" />
              {isFa ? "معرفی خدمات" : "INTRODUCTION"}
            </span>

            <h2 className="mb-5 text-2xl font-extrabold leading-[1.7] text-[var(--color-dark)] sm:text-3xl">
              {service.detail.subtitle}
            </h2>

            <p className="max-w-xl text-sm leading-9 text-[var(--color-dark)]/65 sm:text-base sm:leading-9">
              {service.detail.description}
            </p>
          </div>

          {/* Service Image */}
          <div className="group relative min-h-[280px] overflow-hidden rounded-[1.75rem] border border-[var(--color-sand)]/60 bg-[var(--color-sand-light)] shadow-[0_20px_55px_rgba(23,34,31,0.12)] sm:min-h-[350px]">
            {service.image && (
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark)]/75 via-[var(--color-dark)]/10 to-transparent" />

            <div className="pointer-events-none absolute inset-4 rounded-[1.4rem] border border-white/20" />

            <span className="absolute bottom-7 left-7 text-xs font-semibold tracking-[0.25em] text-white/80">
              POYA MES GILAN
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative isolate overflow-hidden bg-[var(--color-sand-light)] px-6 py-16 sm:py-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(217,201,166,0.25),transparent_40%),linear-gradient(180deg,#efe6d3,#ffffff)]" />

        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <span className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[var(--color-dark-2)]">
              <span className="h-px w-10 bg-[var(--color-sand)]" />
              {isFa ? "توانمندی‌های ما" : "OUR CAPABILITIES"}
            </span>

            <h2 className="text-2xl font-extrabold leading-relaxed text-[var(--color-dark)] sm:text-3xl">
              {isFa ? "ویژگی‌ها و مزایای خدمات" : "Features & Benefits"}
            </h2>
          </div>

          <FeatureCarousel features={service.detail.features} isFa={isFa} />
        </div>
      </section>
    </main>
  );
}
