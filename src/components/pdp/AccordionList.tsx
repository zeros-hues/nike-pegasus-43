"use client";

import React, { useState } from "react";
import { NikeChevronIcon } from "./NikeIcons";

export interface AccordionEntry {
  readonly id: string;
  readonly title: string;
  readonly body: string;
}

interface AccordionListProps {
  items: readonly AccordionEntry[];
  disabled?: boolean;
  className?: string;
}

export function AccordionList({
  items,
  disabled = false,
  className = "mt-4 border-t border-[#CACACB]",
}: AccordionListProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className={className}>
      {items.map((item) => {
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
              <NikeChevronIcon rotated={isOpen} />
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
  );
}
