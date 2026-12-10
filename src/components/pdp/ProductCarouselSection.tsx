"use client";

import React from "react";
import Image from "next/image";
import type { CarouselShoeItem } from "@/data/pegasus43";
import { NikeHeartIcon } from "./NikeIcons";

interface ProductCarouselSectionProps {
  id: string;
  heading: string;
  items: CarouselShoeItem[];
  wishlistedIds: Record<string, boolean>;
  disabled?: boolean;
  onToggleWishlist: (itemId: string) => void;
}

export function ProductCarouselSection({
  id,
  heading,
  items,
  wishlistedIds,
  disabled = false,
  onToggleWishlist,
}: ProductCarouselSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="w-full h-[380px] bg-[#FFFFFF] border-t border-[#E5E5E5] overflow-hidden"
    >
      {/* 56px Header (20px top breathing room, 12px bottom gap to image grid) */}
      <div className="h-[56px] px-4 pt-5 pb-3 flex items-center">
        <h2
          id={`${id}-heading`}
          className="text-[18px] leading-[24px] font-semibold text-[#111111] tracking-[-0.01em] truncate"
        >
          {heading}
        </h2>
      </div>

      {/* 324px Horizontal Snap-Scroll Track (300px cards + 24px bottom clearance before next section divider) */}
      <div className="h-[324px] pb-6 flex items-start gap-[12px] px-4 scroll-px-4 overflow-x-auto snap-x snap-mandatory no-scrollbar">
        {items.map((item) => {
          const isLiked = Boolean(wishlistedIds[item.id]);

          return (
            <article
              key={item.id}
              data-testid="carousel-card"
              className="w-[192px] h-[300px] shrink-0 snap-start flex flex-col"
            >
              {/* 192x192 Studio Image Card (#F5F5F5, crisp 0px square corners) + 48px Wishlist Hit Target (36px white circle at 10px inset) */}
              <div className="relative w-[192px] h-[192px] bg-[#F5F5F5] shrink-0 overflow-hidden">
                <Image
                  src={item.imageSrc}
                  alt={item.name}
                  width={192}
                  height={192}
                  quality={80}
                  sizes="192px"
                  draggable={false}
                  className="w-full h-full object-contain select-none"
                />

                <button
                  type="button"
                  disabled={disabled}
                  aria-disabled={disabled}
                  aria-pressed={isLiked}
                  aria-label={
                    isLiked
                      ? `Remove ${item.name} from wishlist`
                      : `Add ${item.name} to wishlist`
                  }
                  onClick={() => onToggleWishlist(item.id)}
                  className="absolute top-[4px] right-[4px] w-[48px] h-[48px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111111] active:scale-95 transition-transform duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe disabled:cursor-wait"
                >
                  <span className="w-[36px] h-[36px] rounded-full bg-[#FFFFFF] flex items-center justify-center border border-[#E5E5E5]/60">
                    <NikeHeartIcon
                      key={isLiked ? "liked" : "unliked"}
                      filled={isLiked}
                      className={`w-[18px] h-[18px] transition-transform duration-[180ms] nike-motion-safe ${
                        isLiked ? "nike-heart-pulse" : ""
                      }`}
                    />
                  </span>
                </button>
              </div>

              {/* 108px Fixed Metadata Block */}
              <div className="h-[108px] pt-2.5 flex flex-col justify-start">
                {/* Reserved 16px Just In tag line so card titles align cleanly */}
                <div className="h-[16px] flex items-center">
                  {item.tag && (
                    <span className="text-[12px] leading-[16px] font-semibold text-[#D30005]">
                      {item.tag}
                    </span>
                  )}
                </div>

                <h3 className="h-[20px] text-[14px] leading-[20px] font-semibold text-[#111111] truncate">
                  {item.name}
                </h3>

                <p className="mt-0.5 h-[18px] text-[13px] leading-[18px] font-normal text-[#666666] truncate">
                  {item.subtitle}
                </p>

                <div className="mt-1.5 h-[18px] flex items-center gap-1.5 tabular-nums whitespace-nowrap">
                  <span className="text-[14px] leading-[18px] font-semibold text-[#111111]">
                    {item.priceFormatted}
                  </span>
                  {item.compareAtPriceFormatted && (
                    <s className="text-[13px] leading-[18px] font-normal text-[#707072]">
                      {item.compareAtPriceFormatted}
                    </s>
                  )}
                </div>

                <div className="h-[18px] flex items-center">
                  {item.discountText && (
                    <span className="text-[13px] leading-[18px] font-medium text-[#007D48]">
                      {item.discountText}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
