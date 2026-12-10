"use client";

import React, { useState } from "react";
import {
  ACCORDION_DETAILS,
  KEY_SPECS,
  PRODUCT_META,
  TECH_OVERVIEW,
} from "@/data/pegasus43";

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
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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

      <p className="mt-3 text-[15px] leading-[22px] font-normal text-[#39393B]">
        {TECH_OVERVIEW}
      </p>

      {/* 2x2 Specs Grid */}
      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {KEY_SPECS.map((spec) => (
          <div
            key={spec.label}
            className="bg-[#F5F5F5] px-3.5 py-3 rounded-none flex flex-col justify-center"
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
      <div className="mt-4 py-1 text-[13px] leading-[18px] text-[#4B4B4D]">
        Style: {styleCode} · {colorway} · Launch: {PRODUCT_META.launchDate}
      </div>

      {/* Expandable Accordions */}
      <div className="mt-4 border-t border-[#CACACB]">
        {ACCORDION_DETAILS.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          const buttonId = `accordion-trigger-${item.id}`;
          const panelId = `accordion-panel-${item.id}`;

          return (
            <div key={item.id} className="border-b border-[#CACACB]">
              <button
                id={buttonId}
                type="button"
                disabled={disabled}
                aria-disabled={disabled}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleAccordion(item.id)}
                className="min-h-[56px] w-full flex items-center justify-between text-left text-[16px] leading-[22px] font-medium text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:opacity-60 disabled:cursor-wait"
              >
                <span>{item.title}</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`transition-transform duration-[240ms] [transition-timing-function:var(--ease-nike-out)] nike-motion-safe ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-[240ms] [transition-timing-function:var(--ease-nike-out)] nike-motion-safe ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 pointer-events-none"
                }`}
              >
                <div
                  className={`overflow-hidden ${isOpen ? "visible" : "invisible"}`}
                >
                  <div
                    className={`pb-5 text-[14px] leading-[21px] text-[#39393B] transition-transform duration-[240ms] [transition-timing-function:var(--ease-nike-out)] nike-motion-safe ${
                      isOpen ? "translate-y-0" : "-translate-y-1"
                    }`}
                  >
                    {item.body}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
