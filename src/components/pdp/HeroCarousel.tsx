"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import type { HeroSlide } from "@/data/pegasus43";

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
  }>({ isDown: false, startX: 0, startScrollLeft: 0 });
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;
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
    el.scrollTo({
      left: clamped * el.clientWidth,
      behavior: "smooth",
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

  const progressWidthPercent = 100 / slides.length;

  return (
    <section
      aria-label="Product gallery"
      className="relative w-full aspect-square bg-[#F5F5F5] overflow-hidden"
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
        className="flex w-full h-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar cursor-grab active:cursor-grabbing focus:outline-none"
        role="region"
        aria-roledescription="carousel"
        aria-label="Nike Pegasus 43 angles"
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="relative w-full h-full shrink-0 snap-center bg-[#F5F5F5]"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              width={375}
              height={375}
              priority={index === 0}
              loading="eager"
              draggable={false}
              sizes="375px"
              className="w-full h-full object-cover select-none"
            />
          </div>
        ))}
      </div>

      {/* 4px Progress Bar Indicator anchored to bottom edge */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[4px] bg-[#E5E5E5] pointer-events-none"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={slides.length}
        aria-valuenow={activeIndex + 1}
        aria-label={`Photo ${activeIndex + 1} of ${slides.length}`}
      >
        <div
          className="h-full bg-[#9E9EA0] transition-transform duration-200 ease-out"
          style={{
            width: `${progressWidthPercent}%`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />
      </div>
    </section>
  );
}
