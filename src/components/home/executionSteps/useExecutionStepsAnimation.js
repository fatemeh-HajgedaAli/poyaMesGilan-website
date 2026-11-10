
"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useExecutionStepsAnimation(
  sectionRef,
  stepsRef,
  stepsLength
) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stepsContainer = stepsRef.current;

    if (!section || !stepsContainer || !stepsLength) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const cards = gsap.utils
        .toArray("[data-step-card]", stepsContainer)
        .sort(
          (a, b) =>
            Number(a.dataset.stepNumber) -
            Number(b.dataset.stepNumber)
        );

      if (!cards.length) return;

      const createCardsAnimation = ({
        pin,
        start,
        end,
        fromY,
      }) => {
        // Keep cards visible to prevent an empty section
        gsap.set(cards, {
          autoAlpha: 1,
          y: fromY,
          scale: 0.96,
          rotation: 1.5,
          transformOrigin: "50% 100%",
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start,
            end: () => `+=${window.innerHeight * end}`,
            scrub: 1.5,

            pin,
            pinSpacing: pin,

            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        // Cards entrance: step 1 -> step 5
        cards.forEach((card, index) => {
          timeline.to(
            card,
            {
              y: 0,
              scale: 1,
              rotation: 0,
              duration: 0.7,
              ease: "none",
            },
            index * 0.12
          );
        });

        // Hold after all cards are visible
        timeline.to(
          {},
          {
            duration: 1,
          }
        );

        return timeline;
      };

      // Desktop
      mm.add("(min-width: 1024px)", () => {
        createCardsAnimation({
          pin: true,
          start: "top top",
          end: 2.2,
          fromY: 100,
        });
      });

      // Tablet
      mm.add(
        "(min-width: 640px) and (max-width: 1023px)",
        () => {
          createCardsAnimation({
            pin: true,
            start: "top top",
            end: 2,
            fromY: 80,
          });
        }
      );

      // Mobile
      mm.add("(max-width: 639px)", () => {
        createCardsAnimation({
          pin: false,
          start: "top 85%",
          end: 1.2,
          fromY: 55,
        });
      });
    }, section);

    // Refresh after all animations are registered
    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      mm.revert();
      ctx.revert();
    };
  }, [sectionRef, stepsRef, stepsLength]);
}
