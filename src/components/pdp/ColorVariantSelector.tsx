"use client";

import React, { useId } from "react";
import type { ColorwayVariant } from "@/data/pegasus43";

interface ColorVariantSelectorProps {
  variants: ColorwayVariant[];
  activeVariant: ColorwayVariant;
  disabled?: boolean;
  onSelectVariant: (variant: ColorwayVariant) => void;
}

function CircularColorSwatch({
  colorStops,
  isUnavailable,
}: {
  colorStops: string[];
  isUnavailable: boolean;
}) {
  const clipId = useId();
  const stops = colorStops.length > 0 ? colorStops : ["#111111"];
  const stripWidth = 36 / stops.length;

  return (
    <svg
      viewBox="0 0 36 36"
      aria-hidden="true"
      data-testid="colorway-stops"
      className="w-full h-full rounded-full block"
    >
      <defs>
        <clipPath id={clipId}>
          <circle cx="18" cy="18" r="18" />
        </clipPath>
      </defs>

      <g
        clipPath={`url(#${clipId})`}
        transform={stops.length > 1 ? "rotate(-45 18 18)" : undefined}
      >
        {stops.map((hex, stopIdx) => (
          <rect
            key={`${clipId}-stop-${stopIdx}`}
            x={stopIdx * stripWidth}
            y={0}
            width={stripWidth + 0.5}
            height={36}
            fill={hex}
          />
        ))}
      </g>

      {/* Crisp inner edge so light stops (e.g. #FFFFFF) stay defined on #FFFFFF */}
      <circle
        cx="18"
        cy="18"
        r="17.5"
        fill="none"
        stroke="rgba(17, 17, 17, 0.14)"
        strokeWidth="1"
      />

      {isUnavailable && (
        <line
          x1="4"
          y1="32"
          x2="32"
          y2="4"
          stroke="#CACACB"
          strokeWidth="1.75"
        />
      )}
    </svg>
  );
}

export function ColorVariantSelector({
  variants,
  activeVariant,
  disabled = false,
  onSelectVariant,
}: ColorVariantSelectorProps) {
  return (
    <section
      id="colorway-selector"
      data-testid="colorway-selector"
      aria-labelledby="colorway-heading"
      className="w-full px-4 py-5 bg-[#FFFFFF] border-t border-[#E5E5E5]"
    >
      {/* Header Row: Colorway + Active Colorway Display Name (shown only for selected colorway) */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2
          id="colorway-heading"
          className="text-[15px] leading-[20px] font-semibold text-[#111111] shrink-0"
        >
          Colorway
        </h2>
        <span
          data-testid="active-colorway-name"
          className="text-[14px] leading-[20px] font-medium text-[#4B4B4D] text-right truncate"
        >
          {activeVariant.colorwayName}
        </span>
      </div>

      {/* Compact 32px visual circular swatches with 44x44px mobile touch hit target */}
      <div
        role="radiogroup"
        aria-labelledby="colorway-heading"
        className="flex items-center gap-3 flex-wrap"
      >
        {variants.map((variant) => {
          const isSelected = variant.id === activeVariant.id;
          const isUnavailable = !variant.inStock;
          const isDisabled = isUnavailable || disabled;

          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              data-testid={
                isUnavailable
                  ? "colorway-option-sold-out"
                  : "colorway-option"
              }
              disabled={isDisabled}
              aria-disabled={isDisabled}
              aria-checked={isSelected}
              title={variant.colorwayName}
              aria-label={`${variant.colorwayName}${
                isUnavailable ? ", out of stock" : ""
              }`}
              onClick={() => {
                if (!isDisabled) {
                  onSelectVariant(variant);
                }
              }}
              className={`relative w-[32px] h-[32px] rounded-full p-[2px] flex items-center justify-center shrink-0 transition-[transform,border-color,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe before:content-[''] before:absolute before:-inset-[6px] before:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                isSelected
                  ? "border-[1.5px] border-[#111111]"
                  : "border border-[#E5E5E5] hover:border-[#CACACB]"
              } ${
                isUnavailable
                  ? "opacity-45 cursor-not-allowed"
                  : "cursor-pointer active:scale-95"
              }`}
            >
              <CircularColorSwatch
                colorStops={variant.colorStops}
                isUnavailable={isUnavailable}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
