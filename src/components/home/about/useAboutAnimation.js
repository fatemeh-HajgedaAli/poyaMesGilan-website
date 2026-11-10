"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useAboutAnimation(sectionRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const aboutCard = section.querySelector(".about-card");
      const companyCard = section.querySelector(".company-card");
      const aboutImage = section.querySelector(".about-image");

      const stats = gsap.utils.toArray(section.querySelectorAll(".about-stat"));

      if (!aboutCard || !companyCard || !aboutImage) return;

      const createAnimation = ({
        cardY,
        companyY,
        imageScale,
        statsY,
        pin,
        end,
        start,
      }) => {
        // Keep content visible even before animation starts.
        gsap.set([aboutCard, companyCard], {
          autoAlpha: 1,
        });

        gsap.set(aboutCard, {
          y: cardY,
        });

        gsap.set(companyCard, {
          y: companyY,
        });

        gsap.set(aboutImage, {
          scale: 0.9,
        });

        gsap.set(stats, {
          y: statsY,
          autoAlpha: 1,
          scale: 0.94,
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start,
            end: () => `+=${window.innerHeight * end}`,
            scrub: 1.2,
            pin,
            pinSpacing: pin,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 2,
          },
        });

        // About and Company cards
        timeline.to(
          [aboutCard, companyCard],
          {
            y: 0,
            duration: 1,
            ease: "power2.out",
          },
          0,
        );

        // Background image
        timeline.to(
          aboutImage,
          {
            scale: imageScale,
            duration: 1,
            ease: "power2.out",
          },
          0,
        );

        // Statistics
        if (stats.length) {
          timeline.to(
            stats,
            {
              y: 0,
              scale: 1,
              stagger: 0.12,
              duration: 0.8,
              ease: "power2.out",
            },
            0.3,
          );
        }

        return timeline;
      };

      // Desktop and Tablet
      mm.add("(min-width: 768px)", () => {
        createAnimation({
          cardY: 90,
          companyY: 110,
          imageScale: 1.04,
          statsY: 35,
          pin: true,
          end: 2.5,
          start: "top top",
        });
      });

      // Mobile
      mm.add("(max-width: 767px)", () => {
        createAnimation({
          cardY: 45,
          companyY: 55,
          imageScale: 1.02,
          statsY: 20,
          pin: false,
          end: 1.2,
          start: "top 85%",
        });
      });
    }, section);

    // Refresh after layout and trigger creation
    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      mm.revert();
      ctx.revert();
    };
  }, [sectionRef]);
}
