"use client";

import { useEffect } from "react";

export default function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash;

    if (!hash) return;

    const targetId = decodeURIComponent(hash.slice(1));

    const scrollToTarget = () => {
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

    // منتظر تکمیل رندر و Hydration صفحه می‌مانیم.
    requestAnimationFrame(() => {
      requestAnimationFrame(scrollToTarget);
    });
  }, []);

  return null;
}
