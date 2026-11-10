"use client";

import { useLayoutEffect } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useHeroAnimation({
  heroRef,
  sectionRef,
  mediaRef,
  imageRef,
  titleRef,
  copyRef,
  buttonsRef,
  scrollHintRef,
  isFa,
}) {
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const section = sectionRef.current;
    const media = mediaRef.current;
    const image = imageRef.current;
    const title = titleRef.current;
    const copy = copyRef.current;
    const buttons = buttonsRef.current;
    const scrollHint = scrollHintRef.current;

    if (
      !hero ||
      !section ||
      !media ||
      !image ||
      !title ||
      !copy ||
      !buttons ||
      !scrollHint
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    // =====================================
    // DESKTOP ANIMATION
    // Image reveals from RIGHT to LEFT
    // =====================================

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        // Initial states
        gsap.set(media, {
          clipPath: "inset(0% 0% 0% 100%)",
        });

        gsap.set(image, {
          scale: 1.15,
          transformOrigin: "center center",
        });

        gsap.set(title, {
          autoAlpha: 0.8,
          y: 25,
          scale: 0.97,
          filter: "blur(8px)",
        });

        gsap.set(copy, {
          autoAlpha: 0,
          y: 35,
        });

        gsap.set(buttons, {
          autoAlpha: 0,
          y: 25,
        });

        gsap.set(scrollHint, {
          autoAlpha: 1,
        });

        const timeline = gsap.timeline({
          defaults: {
            ease: "none",
          },

          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        timeline
          // 1. Reveal image from right to left
          .to(
            media,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.8,
            },
            0,
          )

          // 2. Smooth image zoom
          .to(
            image,
            {
              scale: 1,
              duration: 0.9,
            },
            0,
          )

          // 3. Original title entrance
          .to(
            title,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.35,
            },
            0.1,
          )

          // 4. Description appears
          .to(
            copy,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.3,
            },
            0.4,
          )

          // 5. Buttons appear after description
          .to(
            buttons,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.25,
            },
            0.52,
          )

          // 6. Scroll indicator disappears
          .to(
            scrollHint,
            {
              autoAlpha: 0,
              duration: 0.15,
            },
            0.35,
          )

          // 7. Description exits near the end
          .to(
            copy,
            {
              autoAlpha: 0,
              y: -25,
              duration: 0.2,
            },
            0.82,
          )

          // 8. Buttons exit near the end
          .to(
            buttons,
            {
              autoAlpha: 0,
              y: -20,
              duration: 0.2,
            },
            0.84,
          );

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      },
    );

    // =====================================
    // MOBILE ANIMATION
    // Image reveals from BOTTOM to TOP
    // =====================================

    mm.add(
      "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        // Image starts completely hidden
        gsap.set(media, {
          clipPath: "inset(100% 0% 0% 0%)",
        });

        gsap.set(image, {
          scale: 1.12,
          transformOrigin: "center center",
        });

        gsap.set(title, {
          autoAlpha: 0.8,
          y: 25,
          scale: 0.97,
          filter: "blur(8px)",
        });

        gsap.set(copy, {
          autoAlpha: 0,
          y: 35,
        });

        gsap.set(buttons, {
          autoAlpha: 0,
          y: 25,
        });

        gsap.set(scrollHint, {
          autoAlpha: 1,
        });

        const timeline = gsap.timeline({
          defaults: {
            ease: "none",
          },

          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        timeline
          // 1. Reveal image from bottom to top
          .to(
            media,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.8,
            },
            0,
          )

          // 2. Smooth image zoom
          .to(
            image,
            {
              scale: 1,
              duration: 0.9,
            },
            0,
          )

          // 3. Original title entrance
          .to(
            title,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 0.35,
            },
            0.1,
          )

          // 4. Description appears
          .to(
            copy,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.3,
            },
            0.4,
          )

          // 5. Buttons appear after description
          .to(
            buttons,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.25,
            },
            0.52,
          )

          // 6. Scroll indicator disappears
          .to(
            scrollHint,
            {
              autoAlpha: 0,
              duration: 0.15,
            },
            0.35,
          )

          // 7. Description exits near the end
          .to(
            copy,
            {
              autoAlpha: 0,
              y: -25,
              duration: 0.2,
            },
            0.82,
          )

          // 8. Buttons exit near the end
          .to(
            buttons,
            {
              autoAlpha: 0,
              y: -20,
              duration: 0.2,
            },
            0.84,
          );

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      },
    );

    // =====================================
    // CLEANUP
    // =====================================

    return () => {
      mm.revert();
    };
  }, [
    heroRef,
    sectionRef,
    mediaRef,
    imageRef,
    titleRef,
    copyRef,
    buttonsRef,
    scrollHintRef,
    isFa,
  ]);
}
