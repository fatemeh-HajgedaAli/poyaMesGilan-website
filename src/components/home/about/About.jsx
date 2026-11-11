"use client";

import { useRef, useState } from "react";
import { useParams } from "next/navigation";

import { getDictionary } from "@/lib/i18n/index";
import { useAboutAnimation } from "./useAboutAnimation";

import AboutHeading from "./components/AboutHeading";
import AboutCard from "./components/AboutCard";
import CompanyCard from "./components/CompanyCard";

export default function About() {
  const params = useParams();
  const locale = params?.locale === "en" ? "en" : "fa";

  const isFa = locale === "fa";
  const dict = getDictionary(locale);

  const [aboutOpen, setAboutOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  const sectionRef = useRef(null);

  // GSAP Animation
  useAboutAnimation(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="about"
      dir={isFa ? "rtl" : "ltr"}
      lang={locale}
      className="
        relative
        flex min-h-[100svh] items-center
        bg-sand-light
        px-4 py-12
        sm:px-8
        lg:py-8
      "
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
        <AboutHeading isFa={isFa} />

        <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-2 lg:gap-5">
          <AboutCard
            title={dict.about.title}
            description={dict.about.description}
            imageAlt={dict.about.imageAlt}
            isOpen={aboutOpen}
            onToggle={() => setAboutOpen((prev) => !prev)}
          />

          <CompanyCard
            companyName={dict.company.name}
            description={dict.about.companyDescription}
            stats={dict.about.stats}
            isOpen={companyOpen}
            onToggle={() => setCompanyOpen((prev) => !prev)}
          />
        </div>
      </div>
    </section>
  );
}
