"use client";

import React from "react";
import type { ShoeSizeSku } from "@/data/pegasus43";

export type SizeUnit = "US" | "EU";
export type SizeGender = "men" | "women";

interface SizeSelectorProps {
  skus: ShoeSizeSku[];
  sizeUnit: SizeUnit;
  sizeGender: SizeGender;
  hideGenderToggle: boolean;
  selectedSku: ShoeSizeSku | null;
  validationError: boolean;
  notifiedSkus: Record<string, boolean>;
  onChangeUnit: (unit: SizeUnit) => void;
  onChangeGender: (gender: SizeGender) => void;
  onSelectSku: (sku: ShoeSizeSku) => void;
  onOpenSizeGuide: () => void;
}

export function formatTileSize(
  sku: ShoeSizeSku,
  unit: SizeUnit,
  gender: SizeGender
): string {
  if (unit === "EU") {
    return `${sku.size_eu}`;
  }
  return gender === "women"
    ? `${sku.size_us_women}`
    : `${sku.size_us_men}`;
}

export function formatSkuLabel(
  sku: ShoeSizeSku,
  unit: SizeUnit,
  gender: SizeGender
): string {
  if (unit === "EU") {
    return `EU ${sku.size_eu}`;
  }
  return gender === "women"
    ? `Women's US ${sku.size_us_women}`
    : `Men's US ${sku.size_us_men}`;
}

export function SizeSelector({
  skus,
  sizeUnit,
  sizeGender,
  hideGenderToggle,
  selectedSku,
  validationError,
  notifiedSkus,
  onChangeUnit,
  onChangeGender,
  onSelectSku,
  onOpenSizeGuide,
}: SizeSelectorProps) {
  const isNotified = selectedSku ? Boolean(notifiedSkus[selectedSku.sku]) : false;

  const selectedDisplayLabel = selectedSku
    ? formatSkuLabel(selectedSku, sizeUnit, sizeGender)
    : "";

  const renderStatusMessage = () => {
    if (validationError && !selectedSku) {
      return (
        <p className="text-[13px] leading-[18px] font-semibold text-[#111111]">
          Please select a size to add to your bag.
        </p>
      );
    }

    if (!selectedSku) {
      return (
        <p className="text-[13px] leading-[18px] text-[#4B4B4D]">
          {sizeUnit === "EU"
            ? "Showing EU sizing"
            : `Showing ${sizeGender === "women" ? "Women's" : "Men's"} US sizing`}
        </p>
      );
    }

    if (selectedSku.stock_status === "low_stock") {
      return (
        <p className="text-[13px] leading-[18px] font-medium text-[#B45309]">
          Just a few left: only {selectedSku.stock_quantity} remaining.
        </p>
      );
    }

    if (selectedSku.stock_status === "sold_out") {
      if (isNotified) {
        return (
          <p className="text-[13px] leading-[18px] font-medium text-[#007D48]">
            Restock alert set for {selectedDisplayLabel}.
          </p>
        );
      }
      return (
        <p className="text-[13px] leading-[18px] font-normal text-[#4B4B4D]">
          {selectedDisplayLabel} is sold out. Tap below to get restock alerts.
        </p>
      );
    }

    return (
      <p className="text-[13px] leading-[18px] font-medium text-[#007D48]">
        {selectedDisplayLabel} selected · In stock
      </p>
    );
  };

  return (
    <section
      id="size-selector"
      aria-label="Size selector"
      className="w-full px-4 pt-3 pb-6 bg-[#FFFFFF] border-t border-[#E5E5E5]"
    >
      {/* Wrapper scopes sticky header strictly to the scrollable size grid */}
      <div className="relative">
        {/* Sticky Header + Toggles (pinned below 56px TopNav until all sizes scroll past) */}
        <div className="sticky top-[56px] z-20 -mx-4 px-4 pt-2 pb-3 bg-[#FFFFFF] border-b border-[#E5E5E5]">
          <div
            className={`h-[44px] flex items-center justify-between transition-colors ${
              validationError && !selectedSku
                ? "border-b-2 border-[#111111] pb-1"
                : ""
            }`}
          >
            <span className="text-[16px] leading-[22px] font-semibold text-[#111111]">
              {validationError && !selectedSku
                ? "Please select a size"
                : "Select Size"}
            </span>

            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="min-h-[44px] inline-flex items-center gap-2 text-[14px] leading-[20px] font-medium text-[#111111] active:opacity-60"
            >
              <svg
                width="24"
                height="17"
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

          {/* Toggles Row below Select Size: Men|Women + US|EU */}
          <div
            className={`mt-2 flex items-center gap-3 ${
              hideGenderToggle ? "justify-end" : "justify-between"
            }`}
          >
            {!hideGenderToggle && (
              <div
                role="group"
                aria-label="Sizing fit preference"
                className="h-[44px] inline-flex items-center rounded-full border border-[#CACACB] bg-[#F5F5F5] p-[3px]"
              >
                {(
                  [
                    { id: "men", label: "Men" },
                    { id: "women", label: "Women" },
                  ] as const
                ).map((option) => {
                  const active = sizeGender === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onChangeGender(option.id)}
                      aria-pressed={active}
                      className={`h-[36px] px-4 rounded-full text-[13px] font-medium leading-none flex items-center justify-center transition-colors ${
                        active
                          ? "bg-[#111111] text-[#FFFFFF]"
                          : "bg-transparent text-[#111111]"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div
              role="group"
              aria-label="Size unit system"
              className="h-[44px] inline-flex items-center rounded-full border border-[#CACACB] bg-[#F5F5F5] p-[3px]"
            >
              {(["US", "EU"] as const).map((unit) => {
                const active = sizeUnit === unit;
                return (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => onChangeUnit(unit)}
                    aria-pressed={active}
                    className={`h-[36px] px-4 rounded-full text-[13px] font-medium leading-none flex items-center justify-center transition-colors ${
                      active
                        ? "bg-[#111111] text-[#FFFFFF]"
                        : "bg-transparent text-[#111111]"
                    }`}
                  >
                    {unit}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4-Column Numeric Size Grid */}
        <div
          role="radiogroup"
          aria-label="Available sizes"
          className="pt-3 grid grid-cols-4 gap-2"
        >
          {skus.map((item) => {
            const isSelected = selectedSku?.sku === item.sku;
            const isSoldOut = item.stock_status === "sold_out";
            const isLowStock = item.stock_status === "low_stock";
            const tileLabel = formatTileSize(item, sizeUnit, sizeGender);
            const fullLabel = formatSkuLabel(item, sizeUnit, sizeGender);

            let tileClasses =
              "bg-[#FFFFFF] border border-[#CACACB] text-[#111111] hover:border-[#111111]";
            if (isSoldOut) {
              tileClasses = isSelected
                ? "bg-[#F5F5F5] border-2 border-[#111111] text-[#707072]"
                : "bg-[#F5F5F5] border border-[#E5E5E5] text-[#707072]";
            } else if (isSelected) {
              tileClasses =
                "bg-[#111111] border border-[#111111] text-[#FFFFFF] font-semibold";
            }

            return (
              <button
                key={item.sku}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${fullLabel}${
                  isSoldOut
                    ? ", sold out"
                    : isLowStock
                    ? `, low stock, ${item.stock_quantity} remaining`
                    : ", in stock"
                }`}
                onClick={() => onSelectSku(item)}
                className={`relative h-[48px] w-full rounded-none flex items-center justify-center px-1 text-[14px] font-medium leading-none tabular-nums whitespace-nowrap overflow-hidden transition-colors active:opacity-70 ${tileClasses}`}
              >
                {isLowStock && (
                  <span
                    aria-hidden="true"
                    className={`absolute top-1.5 right-1.5 w-[6px] h-[6px] rounded-full ${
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

                <span className="relative z-10">{tileLabel}</span>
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
        {renderStatusMessage()}
      </div>
    </section>
  );
}
