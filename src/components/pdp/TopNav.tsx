"use client";

import React from "react";

interface TopNavProps {
  bagCount: number;
  isScrolled?: boolean;
  disabled?: boolean;
  onBackClick: () => void;
  onSearchClick: () => void;
  onBagClick?: () => void;
}

export function TopNav({
  bagCount,
  isScrolled = false,
  disabled = false,
  onBackClick,
  onSearchClick,
  onBagClick,
}: TopNavProps) {
  return (
    <header
      className={`sticky top-0 z-30 h-[56px] w-full relative flex items-center justify-between px-1 transition-[background-color,box-shadow] duration-200 [transition-timing-function:var(--ease-nike-out)] nike-motion-safe ${
        isScrolled
          ? "bg-[#FFFFFF]/95 backdrop-blur-[6px] shadow-[inset_0_-1px_0_#CACACB]"
          : "bg-[#FFFFFF] shadow-[inset_0_-1px_0_#E5E5E5]"
      }`}
      aria-label="Primary navigation"
    >
      {/* Left: Back button */}
      <button
        type="button"
        disabled={disabled}
        aria-disabled={disabled}
        onClick={onBackClick}
        aria-label="Back to Running Shoes"
        className="w-12 h-12 flex items-center justify-center rounded-full text-[#111111] transition-[transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-95 active:opacity-50 disabled:opacity-50 disabled:cursor-wait"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Center: Dead-centered Nike Swoosh relative to the 375px page */}
      <a
        href="#top"
        aria-label="Nike Home"
        className="absolute left-1/2 -translate-x-1/2 h-12 px-3 flex items-center justify-center text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        <svg
          width="56"
          height="20"
          viewBox="0 0 100 36"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M98.5 1.8L27.2 31.9c-5.8 2.4-10.7 3.6-14.6 3.6-4.7 0-8.1-1.6-10.1-4.8-1.9-3-1.8-7.4.3-13.1C4.5 13 7.7 8.1 12.4 2.7c-2.6 5.2-3.3 9.4-2 12.6 1.2 3.1 4.2 4.6 8.9 4.6 2.8 0 6.3-.6 10.6-1.9L98.5 1.8z" />
        </svg>
      </a>

      {/* Right: Search & Bag */}
      <div className="flex items-center">
        <button
          type="button"
          disabled={disabled}
          aria-disabled={disabled}
          onClick={onSearchClick}
          aria-label="Search product details"
          className="w-12 h-12 flex items-center justify-center rounded-full text-[#111111] transition-[transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-95 active:opacity-50 disabled:opacity-50 disabled:cursor-wait"
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </button>

        <button
          type="button"
          disabled={disabled}
          aria-disabled={disabled}
          onClick={onBagClick}
          aria-label={`Shopping bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`}
          className="relative w-12 h-12 flex items-center justify-center rounded-full text-[#111111] transition-[transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-95 active:opacity-50 disabled:opacity-50 disabled:cursor-wait"
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 7h12l1 13H5L6 7z" />
            <path d="M9 7a3 3 0 0 1 6 0" />
          </svg>
          {bagCount > 0 && (
            <span
              key={bagCount}
              data-testid="bag-badge"
              className="nike-bag-bump absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#111111] text-[#FFFFFF] text-[13px] font-semibold leading-none flex items-center justify-center tabular-nums"
            >
              {bagCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
