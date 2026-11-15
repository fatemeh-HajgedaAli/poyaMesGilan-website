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

  return (
    <section
      id="hero"
      dir={isFa ? "rtl" : "ltr"}
      lang={currentLocale}
      aria-label={t.company.name}
      className="relative flex min-h-[100vh] w-full 
       items-center justify-center overflow-hidden"
    >
      <HeroBackground />

      <HeroContent
        isFa={isFa}
        title={t.company.name}
        subtitle={t.hero.description}
        consultation={t.hero.consultation}
        cooperation={t.hero.cooperation}
      />
    </section>
  );
}
