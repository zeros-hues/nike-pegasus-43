import React from "react";

const SKELETON_SIZE_COUNT = 26;

export function PdpSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading Nike Pegasus 43 product details"
      className="w-full max-w-[375px] mx-auto bg-[#FFFFFF] min-h-dvh min-[376px]:border-x min-[376px]:border-[#E5E5E5] relative"
    >
      <span className="sr-only">
        Loading Nike Pegasus 43 product details, pricing, and size availability.
      </span>

      {/* Section 0: Static Top Navigation Chrome (disabled while loading) */}
      <header
        aria-label="Primary navigation"
        className="sticky top-0 z-30 h-[56px] w-full bg-[#FFFFFF] shadow-[inset_0_-1px_0_#E5E5E5] relative flex items-center justify-between px-1"
      >
        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label="Back to Running Shoes"
          className="w-12 h-12 flex items-center justify-center rounded-full text-[#9E9EA0] cursor-wait"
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

        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 h-12 px-3 flex items-center justify-center text-[#111111]"
        >
          <svg width="56" height="20" viewBox="0 0 100 36" fill="currentColor">
            <path d="M98.5 1.8L27.2 31.9c-5.8 2.4-10.7 3.6-14.6 3.6-4.7 0-8.1-1.6-10.1-4.8-1.9-3-1.8-7.4.3-13.1C4.5 13 7.7 8.1 12.4 2.7c-2.6 5.2-3.3 9.4-2 12.6 1.2 3.1 4.2 4.6 8.9 4.6 2.8 0 6.3-.6 10.6-1.9L98.5 1.8z" />
          </svg>
        </span>

        <div className="flex items-center">
          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-label="Search product details"
            className="w-12 h-12 flex items-center justify-center rounded-full text-[#9E9EA0] cursor-wait"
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
            disabled
            aria-disabled="true"
            aria-label="Shopping bag"
            className="w-12 h-12 flex items-center justify-center rounded-full text-[#9E9EA0] cursor-wait"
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
          </button>
        </div>
      </header>

      <main className="pb-[84px]">
        {/* Section 1: Exact 1:1 Studio Hero Skeleton (No icons, flat #F5F5F5 + 4px track) */}
        <section
          aria-label="Loading product gallery"
          className="relative w-full aspect-square bg-[#F5F5F5] overflow-hidden"
        >
          <div
            data-testid="main-photo"
            aria-hidden="true"
            className="w-full h-full bg-[#F5F5F5]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[4px] bg-[#E5E5E5]"
          >
            <div className="h-full w-1/5 bg-[#CACACB]" />
          </div>
        </section>

        {/* Section 2: Semantic Typographic Skeleton (Exact line-height boxes) */}
        <section
          aria-label="Loading product summary"
          className="w-full px-4 pt-4 pb-5 bg-[#FFFFFF]"
        >
          {/* Title line box (h-[30px]): heavy optical bar = H1 */}
          <div className="h-[30px] flex items-center" aria-hidden="true">
            <div className="h-[20px] w-[54%] bg-[#E5E5E5] skeleton-pulse" />
          </div>

          {/* Subtitle line box (mt-1 h-[21px]): thinner, lighter bar = category/colorway */}
          <div className="mt-1 h-[21px] flex items-center" aria-hidden="true">
            <div className="h-[13px] w-[70%] bg-[#EFEFEF] skeleton-pulse" />
          </div>

          {/* Price line box (mt-3 h-[26px]): short dense block = price */}
          <div
            data-testid="price"
            className="mt-3 h-[26px] flex items-center"
            aria-hidden="true"
          >
            <div className="h-[18px] w-[78px] bg-[#DFDFE1] skeleton-pulse" />
          </div>

          {/* Rating line box (mt-1.5 h-[36px]): 5 small star-footprint pips + count bar */}
          <div
            className="mt-1.5 h-[36px] flex items-center gap-2"
            aria-hidden="true"
          >
            <div className="flex items-center gap-1">
              {[0, 1, 2, 3, 4].map((pip) => (
                <span
                  key={pip}
                  className="w-[12px] h-[12px] bg-[#E5E5E5] skeleton-pulse"
                />
              ))}
            </div>
            <div className="h-[13px] w-[62px] bg-[#EFEFEF] skeleton-pulse" />
          </div>
        </section>

        {/* Section 3: Exact-Dimension Size Selector Skeleton (Disabled tiles) */}
        <section
          aria-label="Loading size selector"
          className="w-full px-4 pt-3 pb-6 bg-[#FFFFFF] border-t border-[#E5E5E5]"
        >
          <div className="-mx-4 px-4 py-2 bg-[#FFFFFF] border-b border-[#E5E5E5]">
            <div className="h-[44px] flex items-center justify-between gap-2">
              <div
                aria-hidden="true"
                className="h-[16px] w-[82px] bg-[#E5E5E5] skeleton-pulse"
              />
              <div
                aria-hidden="true"
                className="h-[40px] w-[92px] rounded-full bg-[#F5F5F5] border border-[#E5E5E5]"
              />
              <div
                aria-hidden="true"
                className="h-[15px] w-[92px] bg-[#EFEFEF] skeleton-pulse"
              />
            </div>
          </div>

          <div
            data-testid="size-grid"
            className="pt-3.5 grid grid-cols-3 gap-2"
          >
            {Array.from({ length: SKELETON_SIZE_COUNT }).map((_, index) => (
              <button
                key={index}
                type="button"
                disabled
                aria-disabled="true"
                tabIndex={-1}
                aria-label="Loading size"
                className="h-[48px] w-full rounded-none border border-[#E5E5E5] bg-[#FFFFFF] flex items-center justify-center cursor-wait"
              >
                <span
                  aria-hidden="true"
                  className="h-[12px] w-[58px] bg-[#EFEFEF] skeleton-pulse"
                />
              </button>
            ))}
          </div>

          {/* Reserved 36px Status Bar */}
          <div className="mt-3 h-[36px] flex items-center" aria-hidden="true" />
        </section>

        {/* Section 4: Performance Specs Skeleton */}
        <section
          aria-label="Loading performance details"
          className="w-full px-4 pt-7 pb-4 bg-[#FFFFFF] border-t border-[#E5E5E5]"
          aria-hidden="true"
        >
          <div className="h-[24px] flex items-center">
            <div className="h-[16px] w-[148px] bg-[#E5E5E5] skeleton-pulse" />
          </div>
          <div className="mt-3 space-y-2">
            <div className="h-[14px] w-full bg-[#EFEFEF] skeleton-pulse" />
            <div className="h-[14px] w-[94%] bg-[#EFEFEF] skeleton-pulse" />
            <div className="h-[14px] w-[62%] bg-[#EFEFEF] skeleton-pulse" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {[0, 1, 2, 3].map((cell) => (
              <div
                key={cell}
                className="h-[64px] bg-[#F5F5F5] px-3.5 py-3 flex flex-col justify-center gap-1.5"
              >
                <span className="h-[12px] w-[64%] bg-[#E5E5E5] skeleton-pulse" />
                <span className="h-[14px] w-[48%] bg-[#DFDFE1] skeleton-pulse" />
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Section 6: Disabled Sticky Bottom Action Bar */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-[375px] h-[76px] bg-[#FFFFFF] border-t border-[#E5E5E5] px-4 flex items-center gap-2.5"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label="Favourite unavailable while loading"
          className="w-[52px] h-[52px] shrink-0 rounded-full border border-[#E5E5E5] bg-[#F5F5F5] text-[#9E9EA0] flex items-center justify-center cursor-wait"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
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
          disabled
          aria-disabled="true"
          className="flex-1 h-[52px] rounded-full bg-[#CACACB] text-[#FFFFFF] text-[15px] leading-[20px] font-semibold px-4 flex items-center justify-center cursor-wait"
        >
          Add to Bag
        </button>
      </div>
    </div>
  );
}
