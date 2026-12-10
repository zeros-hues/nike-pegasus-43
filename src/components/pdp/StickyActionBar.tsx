"use client";

import React from "react";

export type StickyCtaMode = "add" | "added" | "notify" | "notified";

interface StickyActionBarProps {
  ctaMode: StickyCtaMode;
  isWishlisted: boolean;
  isScrolled?: boolean;
  disabled?: boolean;
  onToggleWishlist: () => void;
  onActionClick: () => void;
}

const CTA_LABELS: Record<StickyCtaMode, string> = {
  add: "Add to Bag",
  added: "Added to Bag",
  notify: "Notify Me",
  notified: "We'll Notify You",
};

export function StickyActionBar({
  ctaMode,
  isWishlisted,
  isScrolled = false,
  disabled = false,
  onToggleWishlist,
  onActionClick,
}: StickyActionBarProps) {
  const label = CTA_LABELS[ctaMode];

  const ctaColorClass = (() => {
    if (ctaMode === "added") return "bg-[#007D48] text-[#FFFFFF]";
    if (ctaMode === "notify") return "bg-[#39393B] text-[#FFFFFF]";
    return "bg-[#111111] text-[#FFFFFF]";
  })();

  return (
    <div
      className={`fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-[375px] h-[76px] border-t px-4 flex items-center gap-2.5 transition-[background-color,border-color] duration-200 [transition-timing-function:var(--ease-nike-out)] nike-motion-safe ${
        isScrolled
          ? "bg-[#FFFFFF]/95 backdrop-blur-[6px] border-[#CACACB]"
          : "bg-[#FFFFFF] border-[#E5E5E5]"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <button
        type="button"
        disabled={disabled}
        aria-disabled={disabled}
        onClick={onToggleWishlist}
        aria-label={isWishlisted ? "Remove from Favourite" : "Favourite"}
        aria-pressed={isWishlisted}
        className="w-[52px] h-[52px] shrink-0 rounded-full border border-[#CACACB] bg-[#FFFFFF] text-[#111111] flex items-center justify-center transition-[transform,border-color,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-95 active:opacity-60 disabled:opacity-50 disabled:cursor-wait"
      >
        <svg
          key={isWishlisted ? "wish-on" : "wish-off"}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill={isWishlisted ? "#111111" : "none"}
          stroke="#111111"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition-[fill,transform] duration-[180ms] nike-motion-safe ${
            isWishlisted ? "nike-heart-pulse" : ""
          }`}
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      <button
        type="button"
        disabled={disabled}
        aria-disabled={disabled}
        data-testid="sticky-primary-cta"
        onClick={onActionClick}
        className={`flex-1 h-[52px] rounded-full text-[15px] leading-[20px] font-semibold px-4 flex items-center justify-center whitespace-nowrap transition-[transform,background-color,opacity] duration-[180ms] [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.97] active:opacity-80 disabled:bg-[#CACACB] disabled:cursor-wait disabled:active:scale-100 disabled:active:opacity-100 ${ctaColorClass}`}
      >
        <span key={ctaMode} className="nike-status-enter inline-block">
          {label}
        </span>
      </button>
    </div>
  );
}
