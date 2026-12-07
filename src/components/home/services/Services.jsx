"use client";

import { useLayoutEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { useReducedMotion } from "framer-motion";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { getDictionary } from "@/lib/i18n/index";

import ServicesHeading from "./components/ServicesHeading";
import ServiceCard from "./components/ServiceCard";

export default function Services() {
  const { locale } = useParams();

  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const dict = getDictionary(locale);
  const services = dict.services.items;

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section || !services.length) return;

    if (shouldReduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray("[data-service-card]", section);

      if (!cards.length) return;

      // Initial state
      gsap.set(cards, {
        autoAlpha: 0,
        y: 65,
        scale: 0.96,
        transformOrigin: "50% 50%",
      });

      // Animate cards immediately when section enters viewport
      gsap.to(cards, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.75,
        stagger: 0.14,
        ease: "power3.out",

        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [shouldReduceMotion, services.length]);

  return (
    <section
      ref={sectionRef}
      id="services"
      dir={locale === "fa" ? "rtl" : "ltr"}
      lang={locale}
      className="
        relative
        flex min-h-[100svh] items-center
        scroll-mt-20
        bg-[#f4f4f4]
        px-4 py-10
        sm:px-8 sm:py-12
        lg:px-12 lg:py-12
      "
    >
      <div className="mx-auto w-full max-w-5xl mt-16">
        <ServicesHeading
          title={dict.services.title}
          subtitle={dict.services.subtitle}
          shouldReduceMotion={shouldReduceMotion}
        />

        <div
          className="
            mx-auto mt-8 grid w-full
            grid-cols-1
            gap-4
            sm:grid-cols-2 sm:gap-5
            lg:grid-cols-3 lg:gap-5
          "
        >
          {services.map((item, index) => (
            <div key={item.id} data-service-card data-service-index={index}>
              <ServiceCard
                item={item}
                index={index}
                detailsLabel={dict.services.details}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
