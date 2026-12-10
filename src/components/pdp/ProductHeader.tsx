"use client";

import React from "react";

interface ProductHeaderProps {
  name: string;
  category: string;
  colorway: string;
  priceFormatted: string;
  ratingAverage: number;
  reviewCount: number;
  disabled?: boolean;
  onRatingClick: () => void;
}

export function ProductHeader({
  name,
  category,
  colorway,
  priceFormatted,
  ratingAverage,
  reviewCount,
  disabled = false,
  onRatingClick,
}: ProductHeaderProps) {
  return (
    <section
      aria-labelledby="product-title"
      className="w-full px-4 pt-4 pb-5 bg-[#FFFFFF]"
    >
      <h1
        id="product-title"
        className="h-[30px] text-[24px] leading-[30px] font-semibold text-[#111111] tracking-[-0.02em] truncate"
      >
        {name}
      </h1>

      <p className="mt-1 h-[21px] text-[15px] leading-[21px] font-normal text-[#707072] truncate">
        {category} · {colorway}
      </p>

      <p
        data-testid="price"
        className="mt-3 h-[26px] text-[20px] leading-[26px] font-bold text-[#111111] tabular-nums"
      >
        {priceFormatted}
      </p>

      <button
        type="button"
        disabled={disabled}
        aria-disabled={disabled}
        onClick={onRatingClick}
        aria-label={`Rated ${ratingAverage} out of 5 from ${reviewCount} reviews. Jump to customer reviews`}
        className="mt-1.5 h-[36px] inline-flex items-center gap-2 text-[14px] leading-[20px] font-medium text-[#707072] transition-[transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.98] active:opacity-60 disabled:cursor-wait"
      >
        <span className="inline-flex items-center gap-0.5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((starIdx) => (
            <svg
              key={starIdx}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill={starIdx < 4 ? "#707072" : "url(#half-star-header)"}
              stroke="#707072"
              strokeWidth="1.25"
            >
              {starIdx === 4 && (
                <defs>
                  <linearGradient id="half-star-header" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="80%" stopColor="#707072" />
                    <stop offset="80%" stopColor="#FFFFFF" />
                  </linearGradient>
                </defs>
              )}
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </span>
        <span className="tabular-nums underline underline-offset-4">
          {ratingAverage.toFixed(1)} ({reviewCount})
        </span>
      </button>
    </section>
  );
}
