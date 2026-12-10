"use client";

import React, { useState } from "react";
import { POLICY_ACCORDIONS } from "@/data/pegasus43";
import { AccordionList } from "./AccordionList";
import { NikeReturnBoxIcon, NikeTruckIcon } from "./NikeIcons";

interface DeliveryTrustSectionProps {
  disabled?: boolean;
  onOpenReturnKnowMore: () => void;
  onOpenDeliveryKnowMore: () => void;
}

type DeliveryFeedback =
  | { kind: "idle" }
  | { kind: "valid"; message: string; nonce: number }
  | { kind: "error"; message: string; nonce: number };

const METRO_PREFIX_ESTIMATES: Record<string, string> = {
  "1": "Estimated delivery by Sun, 14 Dec · Free delivery",
  "4": "Estimated delivery by Sat, 13 Dec · Free delivery",
  "5": "Estimated delivery by Mon, 15 Dec · Free delivery",
  "6": "Estimated delivery by Tue, 16 Dec · Free delivery",
};

export function DeliveryTrustSection({
  disabled = false,
  onOpenReturnKnowMore,
  onOpenDeliveryKnowMore,
}: DeliveryTrustSectionProps) {
  const [pincode, setPincode] = useState("");
  const [feedback, setFeedback] = useState<DeliveryFeedback>({ kind: "idle" });

  const handleCheckSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (disabled) return;

    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setFeedback((prev) => ({
        kind: "error",
        message: "Enter a valid 6-digit pincode (e.g. 560001).",
        nonce: ("nonce" in prev ? prev.nonce : 0) + 1,
      }));
      return;
    }

    const estimate =
      METRO_PREFIX_ESTIMATES[cleaned[0]] ??
      "Estimated delivery by Wed, 17 Dec · Free delivery";
    setFeedback((prev) => ({
      kind: "valid",
      message: estimate,
      nonce: ("nonce" in prev ? prev.nonce : 0) + 1,
    }));
  };

  return (
    <section
      id="delivery-trust"
      aria-labelledby="delivery-check-heading"
      className="w-full px-4 pb-5 bg-[#FFFFFF] border-t border-[#E5E5E5]"
    >
      {/* Locked 248px Delivery Checker & Trust Block (0px vertical CLS) */}
      <div className="h-[248px] pt-4 pb-0.5 flex flex-col">
        <h2
          id="delivery-check-heading"
          className="h-[22px] text-[16px] leading-[22px] font-semibold text-[#111111]"
        >
          Check delivery date
        </h2>
        <p className="mt-0.5 h-[20px] text-[13px] leading-[20px] font-normal text-[#707072] whitespace-nowrap truncate">
          Enter pincode to know exact delivery dates/charges
        </p>

        <form
          onSubmit={handleCheckSubmit}
          className="mt-2.5 relative h-[48px] rounded-[4px] border border-[#CACACB] bg-[#FFFFFF] focus-within:border-[#111111] transition-colors duration-150 nike-motion-safe flex items-center"
        >
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={pincode}
            disabled={disabled}
            aria-label="Enter pincode to check delivery date"
            placeholder="Pincode"
            onChange={(e) => {
              setPincode(e.target.value.replace(/\D/g, "").slice(0, 6));
              if (feedback.kind !== "idle") {
                setFeedback({ kind: "idle" });
              }
            }}
            className="w-full h-full pl-3.5 pr-[76px] rounded-[4px] bg-transparent text-[14px] text-[#111111] placeholder:text-[#707072] tabular-nums outline-none disabled:cursor-wait"
          />
          <button
            type="submit"
            disabled={disabled}
            aria-disabled={disabled}
            data-testid="pincode-check-button"
            className={`absolute right-0 top-0 h-[48px] min-w-[64px] px-3.5 rounded-r-[4px] flex items-center justify-center text-[14px] font-medium transition-[color,transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111111] active:scale-95 disabled:cursor-wait ${
              pincode.length > 0 ? "text-[#111111]" : "text-[#9E9EA0]"
            }`}
          >
            Check
          </button>
        </form>

        {/* Reserved 24px result line (prevents any vertical shift) */}
        <div
          role="status"
          aria-live="polite"
          data-testid="pincode-status"
          className="mt-1 h-[24px] flex items-center overflow-hidden"
        >
          {feedback.kind === "valid" && (
            <p
              key={`valid-${feedback.nonce}`}
              className="nike-status-enter text-[13px] leading-[18px] font-medium text-[#007D48] truncate"
            >
              {feedback.message}
            </p>
          )}
          {feedback.kind === "error" && (
            <p
              key={`err-${feedback.nonce}`}
              className="nike-status-enter nike-shake-x text-[13px] leading-[18px] font-medium text-[#D30005] truncate"
            >
              {feedback.message}
            </p>
          )}
        </div>

        {/* Two 48px Trust Rows */}
        <div className="mt-1 flex flex-col">
          <div className="h-[48px] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <NikeReturnBoxIcon className="w-[20px] h-[20px] text-[#111111] shrink-0" />
              <span className="text-[13px] leading-[20px] text-[#111111] whitespace-nowrap">
                14-day return and size exchange
              </span>
            </div>
            <button
              type="button"
              disabled={disabled}
              aria-disabled={disabled}
              onClick={onOpenReturnKnowMore}
              className="min-h-[48px] px-1 shrink-0 inline-flex items-center text-[13px] leading-[20px] font-medium text-[#111111] underline underline-offset-4 transition-[transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.98] active:opacity-60 disabled:cursor-wait"
            >
              Know More
            </button>
          </div>

          <div className="h-[48px] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <NikeTruckIcon className="w-[20px] h-[20px] text-[#111111] shrink-0" />
              <span className="text-[13px] leading-[20px] text-[#111111] whitespace-nowrap">
                Free delivery available
              </span>
            </div>
            <button
              type="button"
              disabled={disabled}
              aria-disabled={disabled}
              onClick={onOpenDeliveryKnowMore}
              className="min-h-[48px] px-1 shrink-0 inline-flex items-center text-[13px] leading-[20px] font-medium text-[#111111] underline underline-offset-4 transition-[transform,opacity] duration-150 [transition-timing-function:var(--ease-nike-snap)] nike-motion-safe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.98] active:opacity-60 disabled:cursor-wait"
            >
              Know More
            </button>
          </div>
        </div>
      </div>

      {/* Policy Accordions (56px triggers) */}
      <AccordionList items={POLICY_ACCORDIONS} disabled={disabled} className="mt-1 border-t border-[#CACACB]" />
    </section>
  );
}
