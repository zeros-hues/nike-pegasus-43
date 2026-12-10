"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  PEGASUS_43_SKUS,
  PRODUCT_META,
  VERIFIED_REVIEWS,
  type ShoeSizeSku,
} from "@/data/pegasus43";
import { NikeChevronIcon, NikeCloseIcon } from "./NikeIcons";

export type ActiveSheet =
  | "none"
  | "size-guide"
  | "reviews"
  | "search"
  | "bag"
  | "return-policy"
  | "delivery-info"
  | "menu";

export interface BagItem {
  sku: ShoeSizeSku;
  sizeLabel: string;
  quantity: number;
}

interface PdpSheetsProps {
  activeSheet: ActiveSheet;
  bagItems: BagItem[];
  onClose: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export function PdpSheets({
  activeSheet,
  bagItems,
  onClose,
  onJumpToSection,
}: PdpSheetsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeSheet === "none") return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [activeSheet, onClose]);

  if (activeSheet === "none") return null;

  const quickTopics = [
    { label: "Size & Stock Availability", target: "size-selector" },
    { label: "ReactX + Air Zoom Specs", target: "tech-specs" },
    { label: "Fit Scale & Runner Reviews", target: "reviews-section" },
  ].filter(
    (topic) =>
      !searchQuery.trim() ||
      topic.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="nike-fade-in fixed inset-0 z-50 flex justify-center bg-[#111111]/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-sheet-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[375px] h-full flex flex-col justify-end"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="nike-sheet-enter w-full max-h-[82dvh] bg-[#FFFFFF] border-t border-[#CACACB] rounded-t-[8px] flex flex-col">
          {/* Sheet Header */}
          <div className="h-[56px] px-4 border-b border-[#E5E5E5] flex items-center justify-between shrink-0">
            <h2
              id="pdp-sheet-title"
              className="text-[16px] leading-[22px] font-semibold text-[#111111]"
            >
              {activeSheet === "size-guide" && "Unisex Shoe Size Guide"}
              {activeSheet === "reviews" &&
                `Verified Reviews (${PRODUCT_META.reviewCount})`}
              {activeSheet === "search" && "Search Pegasus 43"}
              {activeSheet === "bag" && "Bag"}
              {activeSheet === "return-policy" &&
                "14-Day Return & Size Exchange"}
              {activeSheet === "delivery-info" && "Free Delivery Information"}
              {activeSheet === "menu" && "Navigate Pegasus 43"}
            </h2>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="w-12 h-12 -mr-2 flex items-center justify-center rounded-full text-[#111111] transition-[transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-95 active:opacity-50"
            >
              <NikeCloseIcon />
            </button>
          </div>

          {/* Sheet Content */}
          <div className="p-4 overflow-y-auto">
            {activeSheet === "size-guide" && (
              <div>
                <p className="text-[14px] leading-[21px] text-[#39393B] mb-4">
                  Pegasus 43 fits true to size. Conversion table below shows US
                  Men&apos;s, US Women&apos;s, and EU equivalents.
                </p>
                <div className="border-t border-[#CACACB]">
                  <div className="grid grid-cols-3 py-2.5 border-b border-[#CACACB] text-[13px] font-semibold text-[#111111]">
                    <span>US Men</span>
                    <span>US Women</span>
                    <span>EU</span>
                  </div>
                  {PEGASUS_43_SKUS.map((row) => (
                    <div
                      key={row.sku}
                      className="grid grid-cols-3 py-2.5 border-b border-[#E5E5E5] text-[14px] text-[#111111] tabular-nums"
                    >
                      <span>{row.size_us_men}</span>
                      <span>{row.size_us_women}</span>
                      <span className="text-[#4B4B4D]">{row.size_eu}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSheet === "reviews" && (
              <div className="flex flex-col gap-3">
                {VERIFIED_REVIEWS.map((review) => (
                  <article
                    key={review.id}
                    className="border border-[#CACACB] rounded-[4px] p-4 bg-[#FFFFFF]"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[14px] font-semibold text-[#111111]">
                        {review.author}
                      </span>
                      <span className="text-[13px] text-[#4B4B4D]">
                        {review.date}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#4B4B4D] mb-2">
                      {review.runnerType} · Size {review.sizeBought} ·{" "}
                      {review.fitRating}
                    </p>
                    <p className="text-[14px] leading-[21px] text-[#111111]">
                      {review.comment}
                    </p>
                  </article>
                ))}
              </div>
            )}

            {activeSheet === "search" && (
              <div>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search specs, sizing, or reviews"
                  aria-label="Search specs, sizing, or reviews"
                  className="w-full h-[44px] px-4 rounded-[24px] bg-[#F5F5F5] text-[14px] text-[#111111] placeholder:text-[#4B4B4D] border border-[#CACACB] focus:bg-[#FFFFFF] focus:border-2 focus:border-[#111111] focus:outline-none"
                />
                <div className="mt-4 flex flex-col divide-y divide-[#E5E5E5]">
                  {quickTopics.map((topic) => (
                    <button
                      key={topic.target}
                      type="button"
                      onClick={() => {
                        onClose();
                        onJumpToSection(topic.target);
                      }}
                      className="min-h-[48px] w-full flex items-center justify-between text-left text-[14px] font-medium text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                    >
                      <span>{topic.label}</span>
                      <span className="text-[13px] text-[#4B4B4D]">Jump</span>
                    </button>
                  ))}
                  {quickTopics.length === 0 && (
                    <p className="py-4 text-[14px] text-[#4B4B4D]">
                      No matching sections on this page.
                    </p>
                  )}
                </div>
              </div>
            )}

            {activeSheet === "bag" && (
              <div>
                {bagItems.length === 0 ? (
                  <p className="py-6 text-[14px] text-[#4B4B4D]">
                    Your bag is currently empty. Select a size on the page to
                    add the Nike Pegasus 43.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {bagItems.map((entry) => (
                      <div
                        key={`${entry.sku.sku}-${entry.sizeLabel}`}
                        className="border border-[#CACACB] rounded-[4px] p-3.5 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-[15px] font-semibold text-[#111111]">
                            {entry.sku.product_name}
                          </p>
                          <p className="text-[13px] text-[#4B4B4D]">
                            {entry.sku.colorway} · Size {entry.sizeLabel}
                          </p>
                          <p className="text-[13px] text-[#4B4B4D]">
                            Qty {entry.quantity}
                          </p>
                        </div>
                        <p className="text-[15px] font-semibold text-[#111111] tabular-nums">
                          ${(entry.sku.price * entry.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeSheet === "return-policy" && (
              <div className="space-y-3 text-[14px] leading-[21px] text-[#39393B]">
                <p>
                  Shoppers receive complimentary 14-day return pickup and size
                  exchanges on unworn items with original packaging and tags
                  attached.
                </p>
                <p>
                  Nike Members also enjoy complimentary 60-day wear-test returns
                  across road-tested running footwear.
                </p>
              </div>
            )}

            {activeSheet === "delivery-info" && (
              <div className="space-y-3 text-[14px] leading-[21px] text-[#39393B]">
                <p>
                  Standard delivery is free on all Nike Pegasus 43 orders.
                  Orders dispatch within 24 hours from fulfillment hubs.
                </p>
                <p>
                  Enter your 6-digit pincode in the delivery checker to view the
                  exact carrier delivery window for your area.
                </p>
              </div>
            )}

            {activeSheet === "menu" && (
              <nav aria-label="Quick section jump" className="flex flex-col divide-y divide-[#E5E5E5]">
                {[
                  { label: "Product Gallery", target: "top" },
                  { label: "Select Size & Stock", target: "size-selector" },
                  { label: "Performance Details", target: "tech-specs" },
                  { label: "Delivery & Returns", target: "delivery-trust" },
                  { label: "Runner Reviews", target: "reviews-section" },
                  { label: "More From Road Running", target: "more-road-running" },
                  { label: "Recently Viewed", target: "recently-viewed" },
                ].map((entry) => (
                  <button
                    key={entry.target}
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToSection(entry.target);
                    }}
                    className="min-h-[48px] w-full flex items-center justify-between text-left text-[15px] font-medium text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:opacity-60"
                  >
                    <span>{entry.label}</span>
                    <NikeChevronIcon className="w-[18px] h-[18px] -rotate-90 text-[#707072]" />
                  </button>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
