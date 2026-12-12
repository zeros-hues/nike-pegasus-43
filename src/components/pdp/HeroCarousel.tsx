"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { HeroSlide } from "@/data/pegasus43";

interface HeroCarouselProps {
  slides: HeroSlide[];
  variantKey: string;
}

export function HeroCarousel({ slides, variantKey }: HeroCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
  }>({ isDown: false, startX: 0, startScrollLeft: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset gallery scroll position when switching colorway variant
    setActiveIndex(0);
    if (scrollerRef.current) {
      scrollerRef.current.scrollLeft = 0;
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "translateX(0%)";
    }
  }, [variantKey]);

  const syncProgressTransform = (el: HTMLDivElement) => {
    if (!progressBarRef.current || el.clientWidth === 0) return;
    const continuousRatio = el.scrollLeft / el.clientWidth;
    const clampedRatio = Math.max(
      0,
      Math.min(Math.max(0, slides.length - 1), continuousRatio)
    );
    progressBarRef.current.style.transform = `translateX(${clampedRatio * 100}%)`;
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;
    syncProgressTransform(el);
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  const goToSlide = (targetIndex: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIndex));
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({
      left: clamped * el.clientWidth,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setActiveIndex(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown || e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    if (!el) return;
    const delta = e.clientX - dragStateRef.current.startX;
    el.scrollLeft = dragStateRef.current.startScrollLeft - delta;
    syncProgressTransform(el);
  };

  const handlePointerUp = () => {
    dragStateRef.current.isDown = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToSlide(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToSlide(activeIndex - 1);
    }
  };

  const progressWidthPercent = 100 / Math.max(1, slides.length);

  return (
    <section
      aria-label="Product gallery"
      className="relative w-full aspect-square bg-[#F6F6F6] overflow-hidden"
    >
      <div
        ref={scrollerRef}
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111111]"
        role="region"
        aria-roledescription="carousel"
        aria-label="Nike Pegasus 43 product views. Use left or right arrow keys to switch angles."
      >
        {slides.map((slide, index) => {
          const isLoaded = Boolean(loadedMap[slide.id]);
          return (
            <div
              key={slide.id}
              className={`relative w-full h-full shrink-0 snap-center ${
                isLoaded || index === 0
                  ? "bg-[#F6F6F6]"
                  : "bg-[#E2E2E4] skeleton-pulse"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                width={375}
                height={375}
                data-testid={index === 0 ? "main-photo" : undefined}
                priority={index === 0}
                fetchPriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
                draggable={false}
                sizes="(max-width: 375px) 100vw, 375px"
                onLoad={() =>
                  setLoadedMap((prev) =>
                    prev[slide.id] ? prev : { ...prev, [slide.id]: true }
                  )
                }
                className={`w-full h-full object-contain select-none transition-opacity duration-[240ms] [transition-timing-function:var(--ease-nike-out)] nike-motion-safe ${
                  isLoaded || index === 0 ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* 4px Progress Bar Indicator tracking swipe position fluidly */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[4px] bg-[#E5E5E5] pointer-events-none"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={slides.length}
        aria-valuenow={activeIndex + 1}
        aria-label={`Photo ${activeIndex + 1} of ${slides.length}`}
      >
        <div
          ref={progressBarRef}
          data-testid="hero-progress-bar"
          className="h-full bg-[#AEAEB0] will-change-transform"
          style={{
            width: `${progressWidthPercent}%`,
            transform: "translateX(0%)",
          }}
        />
      </div>
    </section>
  );
}
