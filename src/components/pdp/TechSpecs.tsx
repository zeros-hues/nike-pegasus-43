"use client";

import React from "react";
import {
  ACCORDION_DETAILS,
  KEY_SPECS,
  PRODUCT_META,
  TECH_OVERVIEW,
} from "@/data/pegasus43";
import { AccordionList } from "./AccordionList";

interface TechSpecsProps {
  styleCode?: string;
  colorway?: string;
  disabled?: boolean;
}

export function TechSpecs({
  styleCode = PRODUCT_META.styleCode,
  colorway = PRODUCT_META.colorway,
  disabled = false,
}: TechSpecsProps) {
  return (
    <section
      id="tech-specs"
      aria-labelledby="tech-specs-heading"
      className="w-full px-4 pt-7 pb-4 bg-[#FFFFFF] border-t border-[#E5E5E5]"
    >
      <h2
        id="tech-specs-heading"
        className="text-[18px] leading-[24px] font-semibold text-[#111111] tracking-[-0.01em]"
      >
        Performance Details
      </h2>

      <p className="mt-3 min-h-[110px] text-[15px] leading-[22px] font-normal text-[#39393B]">
        {TECH_OVERVIEW}
      </p>

      {/* 2x2 Specs Grid */}
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {KEY_SPECS.map((spec, idx) => (
          <div
            key={spec.label}
            className={`bg-[#F5F5F5] px-3.5 py-3 rounded-[4px] flex flex-col justify-center ${
              idx >= 2 ? "min-h-[84px]" : "min-h-[64px]"
            }`}
          >
            <span className="text-[13px] leading-[18px] font-normal text-[#4B4B4D]">
              {spec.label}
            </span>
            <span className="mt-0.5 text-[15px] leading-[20px] font-semibold text-[#111111]">
              {spec.value}
            </span>
          </div>
        ))}
      </div>

      {/* Metadata Row */}
      <div className="mt-4 py-1 min-h-[44px] text-[13px] leading-[18px] text-[#4B4B4D]">
        Style: {styleCode} · {colorway} · Launch: {PRODUCT_META.launchDate}
      </div>

      {/* Expandable Accordions */}
      <AccordionList items={ACCORDION_DETAILS} disabled={disabled} />
    </section>
  );
}
