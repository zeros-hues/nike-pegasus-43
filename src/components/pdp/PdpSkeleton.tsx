import React from "react";
import { COMMON_FACTORS, KEY_SPECS, PEGASUS_43_SKUS } from "@/data/pegasus43";
import {
  NikeBackIcon,
  NikeBagIcon,
  NikeChevronIcon,
  NikeHeartIcon,
  NikeMenuIcon,
  NikeSearchIcon,
} from "./NikeIcons";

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
        className="sticky top-0 z-30 h-[56px] w-full bg-[#FFFFFF] shadow-[inset_0_-1px_0_#E5E5E5] flex items-center justify-between px-1"
      >
        <button
          type="button"
          disabled
          aria-disabled="true"
          aria-label="Back to Running Shoes"
          className="w-12 h-12 shrink-0 flex items-center justify-center rounded-full text-[#9E9EA0] cursor-wait"
        >
          <NikeBackIcon />
        </button>

        <div className="flex-1 flex items-center justify-center min-w-0">
          <span
            aria-hidden="true"
            className="h-12 px-2 flex items-center justify-center text-[#111111]"
          >
            <svg width="52" height="19" viewBox="0 0 100 36" fill="currentColor">
              <path d="M98.5 1.8L27.2 31.9c-5.8 2.4-10.7 3.6-14.6 3.6-4.7 0-8.1-1.6-10.1-4.8-1.9-3-1.8-7.4.3-13.1C4.5 13 7.7 8.1 12.4 2.7c-2.6 5.2-3.3 9.4-2 12.6 1.2 3.1 4.2 4.6 8.9 4.6 2.8 0 6.3-.6 10.6-1.9L98.5 1.8z" />
            </svg>
          </span>
        </div>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-label="Search product details"
            className="w-12 h-12 flex items-center justify-center rounded-full text-[#9E9EA0] cursor-wait"
          >
            <NikeSearchIcon />
          </button>

          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-label="Shopping bag"
            className="w-12 h-12 flex items-center justify-center rounded-full text-[#9E9EA0] cursor-wait"
          >
            <NikeBagIcon />
          </button>

          <button
            type="button"
            disabled
            aria-disabled="true"
            aria-label="Open section menu"
            className="w-12 h-12 flex items-center justify-center rounded-full text-[#9E9EA0] cursor-wait"
          >
            <NikeMenuIcon />
          </button>
        </div>
      </header>

      <main className="pb-[104px]">
        {/* Section 1: Exact 1:1 Studio Hero Skeleton (No icons, flat #F6F6F6 + 4px track) */}
        <section
          aria-label="Loading product gallery"
          className="relative w-full aspect-square bg-[#F6F6F6] overflow-hidden"
        >
          <div
            data-testid="main-photo"
            aria-hidden="true"
            className="w-full h-full bg-[#F6F6F6]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[4px] bg-[#E5E5E5]"
          >
            <div className="h-full w-1/5 bg-[#CACACB]" />
          </div>
        </section>

        {/* Section 2: Semantic Typographic Skeleton for Dynamic Product Data */}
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

        {/* Colorway Variant Selector Skeleton (exact locked heights matching live 32px circle row) */}
        <section
          aria-labelledby="skeleton-colorway-heading"
          className="w-full px-4 py-5 bg-[#FFFFFF] border-t border-[#E5E5E5]"
        >
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2
              id="skeleton-colorway-heading"
              className="text-[15px] leading-[20px] font-semibold text-[#111111] shrink-0"
            >
              Colorway
            </h2>
            <div
              className="h-[20px] flex items-center justify-end"
              aria-hidden="true"
            >
              <div className="h-[13px] w-[108px] bg-[#EFEFEF] skeleton-pulse" />
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              type="button"
              disabled
              aria-disabled="true"
              tabIndex={-1}
              aria-label="Loading colorway"
              className="w-[32px] h-[32px] rounded-full p-[2px] flex items-center justify-center shrink-0 border-[1.5px] border-[#CACACB] cursor-wait"
            >
              <div
                aria-hidden="true"
                className="w-full h-full rounded-full bg-[#EFEFEF] skeleton-pulse"
              />
            </button>
          </div>
        </section>

        {/* Section 3: Static Header Chrome + Dynamic Availability Skeleton Grid */}
        <section
          aria-labelledby="skeleton-size-heading"
          className="w-full px-4 pt-3 pb-6 bg-[#FFFFFF] border-t border-[#E5E5E5]"
        >
          <div className="sticky top-[56px] z-20 -mx-4 px-4 py-2 bg-[#FFFFFF] border-b border-[#E5E5E5]">
            <div className="h-[44px] flex items-center justify-between gap-2">
              <h2
                id="skeleton-size-heading"
                className="text-[15px] leading-[20px] font-semibold text-[#111111] whitespace-nowrap"
              >
                Select Size
              </h2>

              <div
                role="group"
                aria-label="Size unit system"
                className="h-[40px] inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F5F5F5] p-[3px] shrink-0"
              >
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="h-[32px] px-3 rounded-full text-[13px] font-medium leading-none flex items-center justify-center bg-[#CACACB] text-[#FFFFFF] cursor-wait"
                >
                  US
                </button>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="h-[32px] px-3 rounded-full text-[13px] font-medium leading-none flex items-center justify-center bg-transparent text-[#9E9EA0] cursor-wait"
                >
                  EU
                </button>
              </div>

              <button
                type="button"
                disabled
                aria-disabled="true"
                className="min-h-[44px] inline-flex items-center gap-1.5 text-[14px] leading-[20px] font-medium text-[#707072] whitespace-nowrap cursor-wait"
              >
                <svg
                  width="22"
                  height="16"
                  viewBox="0 0 26 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6.5 4.5h13" />
                  <path d="M9 2L6.5 4.5 9 7" />
                  <path d="M17 2l2.5 2.5L17 7" />
                  <path d="M2 10v4.5A1.5 1.5 0 0 0 3.5 16h19a1.5 1.5 0 0 0 1.5-1.5V10" />
                  <path d="M7.5 16v-3" />
                  <path d="M13 16v-2.25" />
                  <path d="M18.5 16v-3" />
                </svg>
                <span>Size Guide</span>
              </button>
            </div>
          </div>

          <div
            data-testid="size-grid"
            className="pt-3.5 grid grid-cols-3 gap-2"
          >
            {PEGASUS_43_SKUS.map((item) => (
              <button
                key={item.sku}
                type="button"
                disabled
                aria-disabled="true"
                tabIndex={-1}
                aria-label={`${item.size_label}, checking availability`}
                className="h-[48px] w-full rounded-none border border-[#E5E5E5] bg-[#FFFFFF] text-[#9E9EA0] flex items-center justify-center px-1.5 text-[13px] font-medium leading-none tabular-nums whitespace-nowrap overflow-hidden cursor-wait"
              >
                <span>{item.size_label}</span>
              </button>
            ))}
          </div>

          {/* Reserved 36px Status Bar */}
          <div className="mt-3 h-[36px] flex items-center">
            <p className="text-[13px] leading-[18px] text-[#707072]">
              Checking availability…
            </p>
          </div>
        </section>

        {/* Section 4: Static Headings & Labels + Dynamic Spec Value Skeletons */}
        <section
          aria-labelledby="skeleton-tech-heading"
          className="w-full px-4 pt-7 pb-4 bg-[#FFFFFF] border-t border-[#E5E5E5]"
        >
          <h2
            id="skeleton-tech-heading"
            className="text-[18px] leading-[24px] font-semibold text-[#111111] tracking-[-0.01em]"
          >
            Performance Details
          </h2>

          <div className="mt-3 h-[110px] flex flex-col justify-between py-[4px]" aria-hidden="true">
            <div className="h-[14px] w-full bg-[#EFEFEF] skeleton-pulse" />
            <div className="h-[14px] w-[96%] bg-[#EFEFEF] skeleton-pulse" />
            <div className="h-[14px] w-[92%] bg-[#EFEFEF] skeleton-pulse" />
            <div className="h-[14px] w-[95%] bg-[#EFEFEF] skeleton-pulse" />
            <div className="h-[14px] w-[54%] bg-[#EFEFEF] skeleton-pulse" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            {KEY_SPECS.map((spec, idx) => (
              <div
                key={spec.label}
                className={`bg-[#F5F5F5] px-3.5 py-3 rounded-none flex flex-col justify-center ${
                  idx >= 2 ? "min-h-[84px]" : "min-h-[64px]"
                }`}
              >
                <span className="text-[13px] leading-[18px] font-normal text-[#4B4B4D]">
                  {spec.label}
                </span>
                <div className="mt-0.5 flex flex-col gap-1.5" aria-hidden="true">
                  <span className="h-[14px] w-[68%] bg-[#DFDFE1] skeleton-pulse" />
                  {idx === 2 && (
                    <span className="h-[14px] w-[42%] bg-[#DFDFE1] skeleton-pulse" />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div
            className="mt-4 py-1 h-[44px] flex flex-col justify-between"
            aria-hidden="true"
          >
            <div className="h-[13px] w-[86%] bg-[#EFEFEF] skeleton-pulse" />
            <div className="h-[13px] w-[28%] bg-[#EFEFEF] skeleton-pulse" />
          </div>

          <div className="mt-4 border-t border-[#CACACB]">
            {["Materials & Care", "Shipping & Free Returns"].map((title) => (
              <div key={title} className="border-b border-[#CACACB]">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="min-h-[56px] w-full flex items-center justify-between text-left text-[16px] leading-[22px] font-medium text-[#707072] cursor-wait"
                >
                  <span>{title}</span>
                  <NikeChevronIcon />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Delivery Check & Purchase Trust Skeleton (248px locked block + 2x56px accordions) */}
        <section
          aria-label="Loading delivery options and purchase policies"
          className="w-full px-4 pb-5 bg-[#FFFFFF] border-t border-[#E5E5E5]"
        >
          <div className="h-[248px] pt-4 pb-0.5 flex flex-col">
            <div className="h-[22px] flex items-center" aria-hidden="true">
              <div className="h-[15px] w-[144px] bg-[#EFEFEF] skeleton-pulse" />
            </div>
            <div
              className="mt-0.5 h-[20px] flex items-center"
              aria-hidden="true"
            >
              <div className="h-[13px] w-[78%] bg-[#F5F5F5] skeleton-pulse" />
            </div>

            <div
              aria-hidden="true"
              className="mt-2.5 h-[48px] w-full rounded-[8px] bg-[#F5F5F5] skeleton-pulse"
            />

            <div className="mt-1 h-[24px]" aria-hidden="true" />

            <div className="mt-1 flex flex-col" aria-hidden="true">
              {[0, 1].map((row) => (
                <div
                  key={row}
                  className="h-[48px] flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-[20px] h-[20px] bg-[#F5F5F5] skeleton-pulse" />
                    <div className="h-[20px] w-[184px] bg-[#F5F5F5] skeleton-pulse" />
                  </div>
                  <div className="h-[20px] w-[68px] bg-[#F5F5F5] skeleton-pulse" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-1 border-t border-[#CACACB]">
            {["Vendor Details", "Return And Exchange Policy"].map((title) => (
              <div key={title} className="border-b border-[#CACACB]">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="min-h-[56px] w-full flex items-center justify-between text-left text-[16px] leading-[22px] font-medium text-[#707072] cursor-wait"
                >
                  <span>{title}</span>
                  <NikeChevronIcon />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Static Chrome + Async Reviews Skeleton */}
        <section
          aria-labelledby="skeleton-reviews-heading"
          className="w-full px-4 pt-7 pb-8 bg-[#FFFFFF] border-t border-[#E5E5E5]"
        >
          <div className="flex items-center justify-between mb-5">
            <h2
              id="skeleton-reviews-heading"
              className="text-[20px] leading-[26px] font-semibold text-[#111111] tracking-[-0.01em]"
            >
              Reviews
            </h2>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((pip) => (
                <span
                  key={pip}
                  className="w-[12px] h-[12px] bg-[#E5E5E5] skeleton-pulse"
                />
              ))}
              <span className="h-[14px] w-[26px] bg-[#DFDFE1] skeleton-pulse" />
            </div>
          </div>

          <div className="bg-[#F5F5F5] p-4 rounded-none mb-5">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[13px] leading-[18px] font-medium text-[#4B4B4D]">
                Fit Consensus
              </span>
              <span
                aria-hidden="true"
                className="h-[14px] w-[76px] bg-[#DFDFE1] skeleton-pulse"
              />
            </div>
            <div
              aria-hidden="true"
              className="relative h-[6px] w-full bg-[#CACACB] flex items-center"
            >
              <span className="absolute left-0 w-[2px] h-[10px] bg-[#9E9EA0]" />
              <span className="absolute right-0 w-[2px] h-[10px] bg-[#9E9EA0]" />
            </div>
            <div className="mt-3 flex items-center justify-between text-[13px] leading-[18px] text-[#707072]">
              <span>Runs Small</span>
              <span>True to Size</span>
              <span>Runs Large</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mb-6">
            {COMMON_FACTORS.map((item) => (
              <div
                key={item.factor}
                className="border border-[#E5E5E5] bg-[#FFFFFF] px-3.5 py-2.5 rounded-none flex flex-col justify-center"
              >
                <span className="text-[13px] leading-[18px] text-[#4B4B4D]">
                  {item.factor}
                </span>
                <div className="mt-0.5 h-[20px] flex items-center" aria-hidden="true">
                  <span className="h-[14px] w-[54%] bg-[#DFDFE1] skeleton-pulse" />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 mb-6" aria-hidden="true">
            {[0, 1].map((card) => (
              <div
                key={card}
                className="min-h-[149px] border border-[#E5E5E5] rounded-none bg-[#FFFFFF] p-4"
              >
                <div className="h-[20px] flex items-center justify-between">
                  <div className="h-[14px] w-[110px] bg-[#E5E5E5] skeleton-pulse" />
                  <div className="h-[13px] w-[72px] bg-[#EFEFEF] skeleton-pulse" />
                </div>
                <div className="mt-1 h-[18px] flex items-center">
                  <div className="h-[13px] w-[60%] bg-[#EFEFEF] skeleton-pulse" />
                </div>
                <div className="mt-2.5 flex flex-col gap-[7px] py-[3px]">
                  <div className="h-[14px] w-full bg-[#EFEFEF] skeleton-pulse" />
                  <div className="h-[14px] w-[94%] bg-[#EFEFEF] skeleton-pulse" />
                  <div className="h-[14px] w-[68%] bg-[#EFEFEF] skeleton-pulse" />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled
            aria-disabled="true"
            className="h-[48px] w-full rounded-full bg-[#F5F5F5] border border-[#E5E5E5] text-[#707072] text-[15px] leading-[20px] font-medium flex items-center justify-center cursor-wait"
          >
            Read All Reviews
          </button>
        </section>

        {/* Section 6 & 7: Locked 380px Carousel Skeletons (2 flat #F5F5F5 192x300 cards each) */}
        {[
          { id: "skeleton-more-running", title: "More From Road Running" },
          { id: "skeleton-recently-viewed", title: "Recently Viewed" },
        ].map((carousel) => (
          <section
            key={carousel.id}
            aria-label={`Loading ${carousel.title}`}
            className="w-full h-[380px] bg-[#FFFFFF] border-t border-[#E5E5E5] overflow-hidden"
          >
            <div className="h-[56px] px-4 pt-5 pb-3 flex items-center">
              <div
                aria-hidden="true"
                className="h-[20px] w-[196px] bg-[#F5F5F5] skeleton-pulse"
              />
            </div>

            <div
              aria-hidden="true"
              className="h-[324px] pb-6 flex items-start gap-[12px] px-4 overflow-hidden"
            >
              {[0, 1].map((card) => (
                <div
                  key={card}
                  className="w-[192px] h-[300px] shrink-0 flex flex-col"
                >
                  <div className="w-[192px] h-[192px] bg-[#F5F5F5] skeleton-pulse" />
                  <div className="h-[108px] pt-2.5 flex flex-col justify-start">
                    <div className="h-[16px] flex items-center">
                      <div className="h-[11px] w-[46px] bg-[#F5F5F5] skeleton-pulse" />
                    </div>
                    <div className="h-[20px] flex items-center">
                      <div className="h-[14px] w-[142px] bg-[#F5F5F5] skeleton-pulse" />
                    </div>
                    <div className="mt-0.5 h-[18px] flex items-center">
                      <div className="h-[13px] w-[118px] bg-[#F5F5F5] skeleton-pulse" />
                    </div>
                    <div className="mt-1.5 h-[18px] flex items-center">
                      <div className="h-[14px] w-[68px] bg-[#F5F5F5] skeleton-pulse" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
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
          <NikeHeartIcon className="w-[20px] h-[20px] opacity-40" />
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
