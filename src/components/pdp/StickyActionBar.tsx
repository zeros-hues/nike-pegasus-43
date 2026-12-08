"use client";

import React from "react";

interface StickyActionBarProps {
  isAddedFeedback: boolean;
  isWishlisted: boolean;
  disabled?: boolean;
  onToggleWishlist: () => void;
  onActionClick: () => void;
}

export function StickyActionBar({
  isAddedFeedback,
  isWishlisted,
  disabled = false,
  onToggleWishlist,
  onActionClick,
}: StickyActionBarProps) {
  const label = isAddedFeedback ? "Added to Bag" : "Add to Bag";

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-[375px] h-[76px] bg-[#FFFFFF] border-t border-[#E5E5E5] px-4 flex items-center gap-2.5"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <button
        type="button"
        disabled={disabled}
        aria-disabled={disabled}
        onClick={onToggleWishlist}
        aria-label={isWishlisted ? "Remove from Favourite" : "Favourite"}
        aria-pressed={isWishlisted}
        className="w-[52px] h-[52px] shrink-0 rounded-full border border-[#CACACB] bg-[#FFFFFF] text-[#111111] flex items-center justify-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-95 active:opacity-60 disabled:opacity-50 disabled:cursor-wait"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill={isWishlisted ? "#111111" : "none"}
          stroke="#111111"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      <button
        type="button"
        disabled={disabled}
        aria-disabled={disabled}
        onClick={onActionClick}
        className={`flex-1 h-[52px] rounded-full text-[15px] leading-[20px] font-semibold px-4 flex items-center justify-center whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-95 active:opacity-50 disabled:bg-[#CACACB] disabled:cursor-wait disabled:active:scale-100 disabled:active:opacity-100 ${
          isAddedFeedback
            ? "bg-[#007D48] text-[#FFFFFF]"
            : "bg-[#111111] text-[#FFFFFF]"
        }`}
      >
        {label}
      </button>
    </div>
  );
}
