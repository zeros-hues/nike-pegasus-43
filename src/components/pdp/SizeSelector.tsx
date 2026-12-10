"use client";

import React, { useState } from "react";
import type { ShoeSizeSku } from "@/data/pegasus43";

export type SizeUnit = "US" | "EU";

interface SizeSelectorProps {
  skus: ShoeSizeSku[];
  sizeUnit: SizeUnit;
  selectedSku: ShoeSizeSku | null;
  selectedSoldOutSku: ShoeSizeSku | null;
  validationError: boolean;
  validationShakeNonce: number;
  disabled?: boolean;
  onChangeUnit: (unit: SizeUnit) => void;
  onSelectSku: (sku: ShoeSizeSku) => void;
  onSelectSoldOutSku: (sku: ShoeSizeSku) => void;
  onOpenSizeGuide: () => void;
}

export function formatSkuLabel(sku: ShoeSizeSku, unit: SizeUnit): string {
  return unit === "EU" ? `EU ${sku.size_eu}` : sku.size_label;
}

export function SizeSelector({
  skus,
  sizeUnit,
  selectedSku,
  selectedSoldOutSku,
  validationError,
  validationShakeNonce,
  disabled = false,
  onChangeUnit,
  onSelectSku,
  onSelectSoldOutSku,
  onOpenSizeGuide,
}: SizeSelectorProps) {
  const [soldOutTapState, setSoldOutTapState] = useState<{
    sku: string;
    nonce: number;
  } | null>(null);

  const selectedDisplayLabel = selectedSku
    ? formatSkuLabel(selectedSku, sizeUnit)
    : "";
  const soldOutDisplayLabel = selectedSoldOutSku
    ? formatSkuLabel(selectedSoldOutSku, sizeUnit)
    : "";

  const statusEntry = (() => {
    if (validationError && !selectedSku && !selectedSoldOutSku) {
      return {
        key: `error-${validationShakeNonce}`,
        className:
          "nike-status-enter nike-shake-x text-[13px] leading-[18px] font-semibold text-[#111111]",
        text: "Please select a size to add to your bag.",
      };
    }

    if (selectedSoldOutSku) {
      return {
        key: `soldout-${selectedSoldOutSku.sku}-${sizeUnit}`,
        className:
          "nike-status-enter text-[13px] leading-[18px] font-medium text-[#4B4B4D]",
        text: `Size ${soldOutDisplayLabel} is sold out — tap Notify Me.`,
      };
    }

    if (!selectedSku) {
      return null;
    }

    if (selectedSku.stock_status === "low_stock") {
      return {
        key: `low-${selectedSku.sku}-${sizeUnit}`,
        className:
          "nike-status-enter text-[13px] leading-[18px] font-medium text-[#B45309]",
        text: `Only a few left: ${selectedSku.stock_quantity} remaining.`,
      };
    }

    return {
      key: `instock-${selectedSku.sku}-${sizeUnit}`,
      className:
        "nike-status-enter text-[13px] leading-[18px] font-medium text-[#007D48]",
      text: `Size ${selectedDisplayLabel} selected · In stock`,
    };
  })();

  const handleSoldOutClick = (item: ShoeSizeSku) => {
    if (disabled) return;
    setSoldOutTapState((prev) => ({
      sku: item.sku,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
    onSelectSoldOutSku(item);
  };

  return (
    <section
      id="size-selector"
      aria-labelledby="size-selector-heading"
      className="w-full px-4 pt-3 pb-6 bg-[#FFFFFF] border-t border-[#E5E5E5]"
    >
      {/* Wrapper scopes sticky header strictly to the scrollable size grid */}
      <div className="relative">
        {/* Single-Row Sticky Header: Select Size — US|EU Toggle — Size Guide */}
        <div className="sticky top-[56px] z-20 -mx-4 px-4 py-2 bg-[#FFFFFF] border-b border-[#E5E5E5]">
          <div
            className={`h-[44px] flex items-center justify-between gap-2 transition-colors duration-200 nike-motion-safe ${
              validationError && !selectedSku && !selectedSoldOutSku
                ? "border-b-2 border-[#111111]"
                : ""
            }`}
          >
            <h2
              key={
                validationError &&
                !selectedSku &&
                !selectedSoldOutSku &&
                validationShakeNonce > 0
                  ? `heading-err-${validationShakeNonce}`
                  : "heading-idle"
              }
              id="size-selector-heading"
              className={`text-[15px] leading-[20px] font-semibold text-[#111111] whitespace-nowrap ${
                validationError &&
                !selectedSku &&
                !selectedSoldOutSku &&
                validationShakeNonce > 0
                  ? "nike-shake-x"
                  : ""
              }`}
            >
              {validationError && !selectedSku && !selectedSoldOutSku
                ? "Please select a size"
                : "Select Size"}
            </h2>

            {/* US | EU Segmented Toggle with sliding thumb */}
            <div
              role="group"
              aria-label="Size unit system"
              className="relative h-[40px] inline-grid grid-cols-2 items-center rounded-full border border-[#CACACB] bg-[#F5F5F5] p-[3px] shrink-0"
            >
              <span
                aria-hidden="true"
                data-testid="size-unit-pill"
                className="pointer-events-none absolute top-[3px] bottom-[3px] left-[3px] w-[calc(50%-3px)] rounded-full bg-[#111111] transition-transform duration-[180ms] [transition-timing-function:var(--ease-nike-out)] nike-motion-safe"
                style={{
                  transform:
                    sizeUnit === "EU" ? "translateX(100%)" : "translateX(0%)",
                }}
              />
              {(["US", "EU"] as const).map((unit) => {
                const active = sizeUnit === unit;
                return (
                  <button
                    key={unit}
                    type="button"
                    disabled={disabled}
                    aria-disabled={disabled}
                    onClick={() => onChangeUnit(unit)}
                    aria-pressed={active}
                    className={`relative z-10 h-[32px] w-[44px] rounded-full text-[13px] font-medium leading-none flex items-center justify-center transition-colors duration-[180ms] [transition-timing-function:var(--ease-nike-out)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] disabled:cursor-wait ${
                      active ? "text-[#FFFFFF]" : "text-[#111111]"
                    }`}
                  >
                    {unit}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={disabled}
              aria-disabled={disabled}
              onClick={onOpenSizeGuide}
              className="min-h-[44px] inline-flex items-center gap-1.5 text-[14px] leading-[20px] font-medium text-[#111111] whitespace-nowrap transition-[transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.98] active:opacity-60 disabled:cursor-wait"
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

        {/* 3-Column Dual-Gender Size Grid (M 3.5 / W 5 ... M 16 / W 17.5) */}
        <div
          data-testid="size-grid"
          role="radiogroup"
          aria-labelledby="size-selector-heading"
          className="pt-3.5 grid grid-cols-3 gap-2"
        >
          {skus.map((item) => {
            const isSelected = selectedSku?.sku === item.sku;
            const isSoldOut = item.stock_status === "sold_out";
            const isSoldOutSelected = selectedSoldOutSku?.sku === item.sku;
            const isLowStock = item.stock_status === "low_stock";
            const isNudgedSoldOut = soldOutTapState?.sku === item.sku;
            const label = formatSkuLabel(item, sizeUnit);

            let tileClasses =
              "bg-[#FFFFFF] border border-[#CACACB] text-[#111111] hover:border-[#111111]";
            if (isSoldOut) {
              tileClasses = isSoldOutSelected
                ? "bg-[#EFEFEF] border border-[#707072] text-[#707072] cursor-pointer"
                : "bg-[#F5F5F5] border border-[#E5E5E5] text-[#707072] cursor-pointer hover:border-[#CACACB]";
            } else if (isSelected) {
              tileClasses =
                "bg-[#111111] border border-[#111111] text-[#FFFFFF] font-semibold";
            }

            return (
              <button
                key={item.sku}
                type="button"
                role="radio"
                data-testid={
                  isSoldOut ? "size-button-sold-out" : "size-button"
                }
                disabled={disabled}
                aria-disabled={isSoldOut || disabled}
                aria-checked={isSelected || isSoldOutSelected}
                aria-label={`${label}${
                  isSoldOut
                    ? ", sold out, tap to notify me"
                    : isLowStock
                    ? `, only a few left, ${item.stock_quantity} remaining`
                    : ", in stock"
                }`}
                onClick={() => {
                  if (disabled) return;
                  if (isSoldOut) {
                    handleSoldOutClick(item);
                  } else {
                    onSelectSku(item);
                  }
                }}
                className={`relative h-[48px] w-full rounded-[4px] flex items-center justify-center px-1.5 text-[13px] font-medium leading-none tabular-nums whitespace-nowrap overflow-hidden transition-[background-color,border-color,color,transform,opacity] duration-[180ms] [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.97] disabled:active:scale-100 ${tileClasses}`}
              >
                {isLowStock && (
                  <span
                    aria-hidden="true"
                    title={`Only a few left: ${item.stock_quantity} remaining`}
                    className={`absolute top-1.5 right-1.5 w-[6px] h-[6px] rounded-full transition-colors duration-[180ms] nike-motion-safe ${
                      isSelected ? "bg-[#F59E0B]" : "bg-[#B45309]"
                    }`}
                  />
                )}

                {isSoldOut && (
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="0"
                      y1="100%"
                      x2="100%"
                      y2="0"
                      stroke="#CACACB"
                      strokeWidth="1"
                    />
                  </svg>
                )}

                <span
                  key={
                    isNudgedSoldOut
                      ? `nudge-${soldOutTapState?.nonce}`
                      : "label"
                  }
                  className={`relative z-10 ${
                    isNudgedSoldOut ? "nike-soldout-nudge inline-block" : ""
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 36px Reserved Status Bar */}
      <div
        role="status"
        aria-live="polite"
        className="mt-3 h-[36px] flex items-center overflow-hidden"
      >
        {statusEntry && (
          <p key={statusEntry.key} className={statusEntry.className}>
            {statusEntry.text}
          </p>
        )}
      </div>
    </section>
  );
}
