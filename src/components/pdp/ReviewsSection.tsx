"use client";

import React from "react";
import {
  COMMON_FACTORS,
  PRODUCT_META,
  VERIFIED_REVIEWS,
} from "@/data/pegasus43";

interface ReviewsSectionProps {
  reviewsPulseNonce?: number;
  disabled?: boolean;
  onReadAllReviews: () => void;
}

export function ReviewsSection({
  reviewsPulseNonce = 0,
  disabled = false,
  onReadAllReviews,
}: ReviewsSectionProps) {
  const topReviews = VERIFIED_REVIEWS.slice(0, 2);

  return (
    <section
      id="reviews-section"
      aria-labelledby="reviews-heading"
      className="relative w-full px-4 pt-7 pb-8 bg-[#FFFFFF] border-t border-[#E5E5E5]"
    >
      {reviewsPulseNonce > 0 && (
        <span
          key={reviewsPulseNonce}
          aria-hidden="true"
          className="nike-reviews-focus pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#111111]"
        />
      )}
      {/* Header Row */}
      <div className="flex items-center justify-between mb-5">
        <h2
          id="reviews-heading"
          className="text-[20px] leading-[26px] font-semibold text-[#111111] tracking-[-0.01em] tabular-nums"
        >
          Reviews ({PRODUCT_META.reviewCount})
        </h2>

        <div
          role="img"
          className="flex items-center gap-1.5"
          aria-label={`Average rating ${PRODUCT_META.ratingAverage.toFixed(1)} out of 5`}
        >
          <span className="inline-flex items-center gap-0.5" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((starIdx) => (
              <svg
                key={starIdx}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="#111111"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </span>
          <span className="text-[15px] leading-[20px] font-bold text-[#111111] tabular-nums">
            {PRODUCT_META.ratingAverage.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Fit Scale Card */}
      <div
        role="img"
        aria-label="Fit consensus: True to Size on a scale from Runs Small to Runs Large"
        className="bg-[#F5F5F5] p-4 rounded-[4px] mb-5"
      >
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[13px] leading-[18px] font-medium text-[#4B4B4D]">
            Fit Consensus
          </span>
          <span className="text-[14px] leading-[18px] font-semibold text-[#111111]">
            True to Size
          </span>
        </div>

        <div
          aria-hidden="true"
          className="relative h-[6px] w-full bg-[#CACACB] flex items-center"
        >
          <span className="absolute left-0 w-[2px] h-[10px] bg-[#9E9EA0]" />
          <span className="absolute left-1/2 -translate-x-1/2 w-[12px] h-[12px] rounded-full bg-[#111111] ring-2 ring-[#F5F5F5]" />
          <span className="absolute right-0 w-[2px] h-[10px] bg-[#9E9EA0]" />
        </div>

        <div
          aria-hidden="true"
          className="mt-3 flex items-center justify-between text-[13px] leading-[18px] text-[#4B4B4D]"
        >
          <span>Runs Small</span>
          <span className="font-semibold text-[#111111]">True to Size</span>
          <span>Runs Large</span>
        </div>
      </div>

      {/* Common Factors 2x2 Grid */}
      <div
        aria-label="Common review factors"
        className="grid grid-cols-2 gap-2.5 mb-6"
      >
        {COMMON_FACTORS.map((item) => (
          <div
            key={item.factor}
            className="border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 rounded-[4px] flex flex-col justify-center"
          >
            <span className="text-[13px] leading-[18px] text-[#4B4B4D]">
              {item.factor}
            </span>
            <span className="mt-0.5 text-[14px] leading-[20px] font-semibold text-[#111111]">
              {item.sentiment}
            </span>
          </div>
        ))}
      </div>

      {/* Top 2 Verified Runner Reviews */}
      <div className="flex flex-col gap-3 mb-6">
        {topReviews.map((review) => (
          <article
            key={review.id}
            className="min-h-[149px] border border-[#CACACB] rounded-[4px] bg-[#FFFFFF] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  role="img"
                  className="inline-flex items-center gap-0.5 shrink-0"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <svg
                      key={idx}
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="#111111"
                      aria-hidden="true"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </span>
                <span className="text-[14px] leading-[20px] font-semibold text-[#111111] truncate">
                  {review.author}
                </span>
              </div>

              <span className="text-[13px] leading-[18px] text-[#4B4B4D] shrink-0 tabular-nums">
                {review.sizeBought}
              </span>
            </div>

            <p className="mt-1 text-[13px] leading-[18px] text-[#4B4B4D]">
              {review.runnerType} · {review.fitRating}
            </p>

            <p className="mt-2.5 text-[14px] leading-[21px] text-[#111111]">
              {review.comment}
            </p>
          </article>
        ))}
      </div>

      {/* Read All Reviews CTA */}
      <button
        type="button"
        disabled={disabled}
        aria-disabled={disabled}
        onClick={onReadAllReviews}
        className="h-[48px] w-full rounded-full bg-[#F5F5F5] border border-[#CACACB] text-[#111111] text-[15px] leading-[20px] font-medium flex items-center justify-center transition-[transform,background-color,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe hover:bg-[#EAEAEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.985] active:opacity-70 disabled:opacity-50 disabled:cursor-wait"
      >
        Read All Reviews
      </button>
    </section>
  );
}
