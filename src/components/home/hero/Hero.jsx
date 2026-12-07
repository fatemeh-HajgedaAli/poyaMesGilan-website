"use client";

import { useParams } from "next/navigation";
import { getDictionary } from "@/lib/i18n";

import HeroBackground from "./components/HeroBackground";
import HeroContent from "./components/HeroContent";

export default function Hero() {
  const params = useParams();

  const currentLocale = params?.locale === "en" ? "en" : "fa";
  const isFa = currentLocale === "fa";

  const t = getDictionary(currentLocale);
  const content = t.hero;

  return (
    <section
      id="hero"
      dir={isFa ? "rtl" : "ltr"}
      lang={currentLocale}
      aria-label={t.company.name}
      className="
        relative flex min-h-screen w-full
        items-center justify-center overflow-hidden
      "
    >
      <HeroBackground />

      <HeroContent
        currentLocale={currentLocale}
        title={t.company.name}
        subtitle={content.description}
        consultation={content.consultation}
        cooperation={content.cooperation}
      />
    </section>
  );
}
