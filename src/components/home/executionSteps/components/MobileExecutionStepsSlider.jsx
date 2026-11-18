"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { formatNumber } from "@/lib/utils/formatNumber";

const BASE_HEIGHTS = [170, 190, 210, 230, 250];
const ACTIVE_HEIGHT = 330;
const STACK_OFFSET = 42;
const SWIPE_THRESHOLD = 50;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);

  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export default function MobileExecutionStepsSlider({
  steps = [],
  locale = "en",
  isRTL = false,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const touchStart = useRef({ x: 0, y: 0 });
  const lockedAxis = useRef(null);

  const dir = isRTL ? -1 : 1;
  const total = steps.length;

  // Keep the active index valid without synchronizing state in an effect.
  const currentIndex = Math.min(activeIndex, Math.max(total - 1, 0));

  const goTo = (index) => {
    const nextIndex = Math.max(0, Math.min(index, total - 1));

    setActiveIndex(nextIndex);
    setDragX(0);
  };

  const handleTouchStart = (event) => {
    if (total <= 1) return;

    const touch = event.touches[0];

    touchStart.current = {
      x: touch.clientX,
      y: touch.clientY,
    };

    lockedAxis.current = null;
    setIsDragging(true);
  };

  const handleTouchMove = (event) => {
    if (!isDragging) return;

    const touch = event.touches[0];

    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;

    if (!lockedAxis.current) {
      if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
        lockedAxis.current =
          Math.abs(deltaX) > Math.abs(deltaY) ? "horizontal" : "vertical";
      }
    }

    if (lockedAxis.current === "horizontal") {
      const isAtStart = currentIndex === 0 && deltaX * dir > 0;
      const isAtEnd = currentIndex === total - 1 && deltaX * dir < 0;

      const adjustedDelta = isAtStart || isAtEnd ? deltaX * 0.25 : deltaX;

      setDragX(adjustedDelta);
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;

    setIsDragging(false);

    if (lockedAxis.current === "horizontal") {
      if (dragX < -SWIPE_THRESHOLD * dir) {
        goTo(currentIndex + 1);
      } else if (dragX > SWIPE_THRESHOLD * dir) {
        goTo(currentIndex - 1);
      } else {
        setDragX(0);
      }
    } else {
      setDragX(0);
    }

    lockedAxis.current = null;
  };

  const getCardStyle = (index) => {
    const distance = index - currentIndex;
    const absDistance = Math.abs(distance);

    const baseHeight =
      BASE_HEIGHTS[Math.min(absDistance - 1, BASE_HEIGHTS.length - 1)];

    const height = distance === 0 ? ACTIVE_HEIGHT : baseHeight;

    const horizontalOffset = distance * STACK_OFFSET * dir;

    const transform =
      distance === 0
        ? `translateX(calc(-50% + ${dragX}px)) scale(1)`
        : `translateX(calc(-50% + ${horizontalOffset}px)) scale(${
            1 - absDistance * 0.035
          })`;

    return {
      height: `${height}px`,
      transform,
      zIndex: total - absDistance,
      opacity: absDistance > 2 ? 0 : 1,
      transition:
        isDragging || reducedMotion
          ? "none"
          : "transform 350ms ease, height 350ms ease, opacity 350ms ease",
      pointerEvents: distance === 0 ? "auto" : "none",
    };
  };

  if (!steps.length) return null;

  return (
    <div className="sm:hidden w-full" dir="ltr">
      {/* Slider */}
      <div
        className="relative w-full overflow-hidden select-none touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        <div className="relative h-[350px] w-full">
          {steps.map((step, index) => {
            const isActive = index === currentIndex;
            const isLast = index === total - 1;

            const stepNumber = formatNumber(step.id, locale, {
              minimumIntegerDigits: 2,
              useGrouping: false,
            });

            const cardColor = isLast
              ? "bg-[#d9cbb0] text-[#111c20]"
              : "bg-[#111c20] text-white";

            const accentColor = isLast ? "bg-[#a66a3f]" : "bg-[#c49a6c]";

            return (
              <article
                key={step.id ?? index}
                dir={isRTL ? "rtl" : "ltr"}
                className={`
                  absolute bottom-0 left-1/2
                  w-[88%] max-w-[420px]
                  overflow-hidden rounded-t-3xl
                  shadow-md
                  ${cardColor}
                  ${
                    isActive
                      ? "ring-2 ring-[#a66a3f] ring-offset-2 shadow-xl"
                      : "opacity-90"
                  }
                `}
                style={getCardStyle(index)}
                aria-hidden={!isActive}
              >
                <div className="relative z-10 flex h-full flex-col p-6">
                  {/* Number */}
                  <span
                    dir="ltr"
                    className="
                      self-start
                      text-3xl font-black tracking-tight
                      tabular-nums
                    "
                  >
                    {stepNumber}
                  </span>

                  {/* Accent Line */}
                  <span
                    className={`
                      mt-4 mb-4
                      block h-[2px] w-8
                      ${accentColor}
                    `}
                  />

                  {/* Title */}
                  <h3 className="text-base font-bold leading-7 sm:text-lg">
                    {step.title}
                  </h3>

                  {/* Description */}
                  {isActive && (
                    <p
                      className={`
                        mt-3 text-sm leading-7
                        ${isLast ? "text-[#111c20]/65" : "text-white/55"}
                      `}
                    >
                      {step.description}
                    </p>
                  )}

                  {/* Decorative Number */}
                  <span
                    dir="ltr"
                    aria-hidden="true"
                    className={`
                      pointer-events-none absolute
                      -bottom-2 -left-1
                      text-[100px] font-black
                      leading-none tracking-tighter
                      opacity-[0.07]
                      ${isLast ? "text-[#111c20]" : "text-white"}
                    `}
                  >
                    {stepNumber}
                  </span>

                  {/* Active Indicator */}
                  {isActive && (
                    <span
                      className="
                        absolute bottom-0 left-1/2
                        h-1 w-10 -translate-x-1/2
                        rounded-full bg-[#c49a6c]
                      "
                    />
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between gap-3">
        {/* Counter */}
        <span
          className="
            text-sm font-medium text-neutral-500
            tabular-nums whitespace-nowrap
          "
        >
          {formatNumber(currentIndex + 1, locale)} /{" "}
          {formatNumber(total, locale)}
        </span>

        {/* Navigation Dots */}
        <div className="flex items-center gap-2">
          {steps.map((step, index) => (
            <button
              key={step.id ?? index}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`${
                isRTL ? "رفتن به مرحله" : "Go to step"
              } ${formatNumber(index + 1, locale)}`}
              aria-current={currentIndex === index ? "step" : undefined}
              className={`
                h-2 rounded-full transition-all duration-300
                ${
                  currentIndex === index
                    ? "w-7 bg-[#a66a3f]"
                    : "w-2 bg-neutral-300"
                }
              `}
            />
          ))}
        </div>

        {/* Previous / Next */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(currentIndex - 1)}
            disabled={currentIndex === 0}
            aria-label={isRTL ? "مرحله قبلی" : "Previous step"}
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full border border-[#c49a6c]/40
              text-[#111c20]
              disabled:cursor-not-allowed disabled:opacity-30
            "
          >
            <span aria-hidden="true">{isRTL ? "→" : "←"}</span>
          </button>

          <button
            type="button"
            onClick={() => goTo(currentIndex + 1)}
            disabled={currentIndex === total - 1}
            aria-label={isRTL ? "مرحله بعدی" : "Next step"}
            className="
              flex h-9 w-9 items-center justify-center
              rounded-full border border-[#c49a6c]/40
              text-[#111c20]
              disabled:cursor-not-allowed disabled:opacity-30
            "
          >
            <span aria-hidden="true">{isRTL ? "←" : "→"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
