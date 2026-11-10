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

    if (!section || shouldReduceMotion || !services.length) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray("[data-service-card]", section);

      if (!cards.length) return;

      const createCardsAnimation = ({ pin, start, fromY, duration }) => {
        // تمام کارت‌ها در ابتدا پایین‌تر از موقعیت اصلی قرار می‌گیرند.
        gsap.set(cards, {
          autoAlpha: 0,
          y: fromY,
          scale: 0.94,
          transformOrigin: "50% 50%",
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start,
            end: () => `+=${window.innerHeight * duration}`,
            scrub: 1.2,
            pin,
            pinSpacing: pin,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        // ورود ترتیبی کارت‌ها از پایین به بالا
        cards.forEach((card, index) => {
          timeline.to(
            card,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: "none",
            },
            index * 0.35,
          );
        });

        // مکث بعد از نمایش آخرین کارت
        timeline.to(
          {},
          {
            duration: 0.8,
          },
        );

        return timeline;
      };

      // Desktop
      mm.add("(min-width: 1024px)", () => {
        createCardsAnimation({
          pin: true,
          start: "top 80px",
          fromY: 110,
          duration: Math.max(1.8, cards.length * 0.35 + 0.8),
        });
      });

      // Tablet
      mm.add("(min-width: 640px) and (max-width: 1023px)", () => {
        createCardsAnimation({
          pin: true,
          start: "top 80px",
          fromY: 90,
          duration: Math.max(2, cards.length * 0.35 + 0.8),
        });
      });

      // Mobile
      mm.add("(max-width: 639px)", () => {
        createCardsAnimation({
          pin: false,
          start: "top 85%",
          fromY: 65,
          duration: Math.max(1.2, cards.length * 0.35 + 0.8),
        });
      });
    }, section);

    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      mm.revert();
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
      <div className="mx-auto w-full max-w-5xl">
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
