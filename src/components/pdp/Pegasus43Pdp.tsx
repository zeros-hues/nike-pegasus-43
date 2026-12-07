"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  HERO_SLIDES,
  PEGASUS_43_SKUS,
  PRODUCT_META,
  type ShoeSizeSku,
} from "@/data/pegasus43";
import { TopNav } from "./TopNav";
import { HeroCarousel } from "./HeroCarousel";
import { ProductHeader } from "./ProductHeader";
import {
  SizeSelector,
  formatSkuLabel,
  type SizeGender,
  type SizeUnit,
} from "./SizeSelector";
import { TechSpecs } from "./TechSpecs";
import { ReviewsSection } from "./ReviewsSection";
import { StickyActionBar } from "./StickyActionBar";
import { PdpSheets, type ActiveSheet, type BagItem } from "./PdpSheets";

export function Pegasus43Pdp() {
  const [sizeUnit, setSizeUnit] = useState<SizeUnit>("US");
  const [sizeGender, setSizeGender] = useState<SizeGender>("men");
  const [hideGenderToggle, setHideGenderToggle] = useState(false);
  const [selectedSku, setSelectedSku] = useState<ShoeSizeSku | null>(null);
  const [validationError, setValidationError] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [notifiedSkus, setNotifiedSkus] = useState<Record<string, boolean>>({});
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>("none");

  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const genderParam = params.get("gender")?.toLowerCase();
    if (genderParam === "women" || genderParam === "men") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync optional global gender filter from URL query after mount
      setSizeGender(genderParam);
      setHideGenderToggle(true);
    }

    return () => {
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectSku = (sku: ShoeSizeSku) => {
    setSelectedSku(sku);
    setValidationError(false);
    setAddedFeedback(false);
  };

  const handlePrimaryAction = () => {
    if (!selectedSku) {
      setValidationError(true);
      const sizeEl = document.getElementById("size-selector");
      if (sizeEl) {
        sizeEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (selectedSku.stock_status === "sold_out") {
      setNotifiedSkus((prev) => ({ ...prev, [selectedSku.sku]: true }));
      return;
    }

    const chosenLabel = formatSkuLabel(selectedSku, sizeUnit, sizeGender);

    setBagItems((prev) => {
      const existing = prev.find(
        (item) =>
          item.sku.sku === selectedSku.sku && item.sizeLabel === chosenLabel
      );
      if (existing) {
        return prev.map((item) =>
          item.sku.sku === selectedSku.sku && item.sizeLabel === chosenLabel
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        { sku: selectedSku, sizeLabel: chosenLabel, quantity: 1 },
      ];
    });

    setAddedFeedback(true);
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = setTimeout(() => {
      setAddedFeedback(false);
    }, 1800);
  };

  return (
    <div
      id="top"
      className="w-full max-w-[375px] mx-auto bg-[#FFFFFF] min-h-dvh min-[376px]:border-x min-[376px]:border-[#E5E5E5] relative"
    >
      {/* Section 0: Top Navigation Bar (56px) */}
      <TopNav
        bagCount={bagCount}
        onBackClick={() => scrollToElement("top")}
        onSearchClick={() => setActiveSheet("search")}
        onBagClick={() => setActiveSheet("bag")}
      />

      <main className="pb-[84px]">
        {/* Section 1: Hero Photo Carousel (375x375px, 1:1) */}
        <HeroCarousel slides={HERO_SLIDES} />

        {/* Section 2: Product Header & Price */}
        <ProductHeader
          name={PRODUCT_META.name}
          category={PRODUCT_META.category}
          colorway={PRODUCT_META.colorway}
          priceFormatted={PRODUCT_META.priceFormatted}
          ratingAverage={PRODUCT_META.ratingAverage}
          reviewCount={PRODUCT_META.reviewCount}
          onRatingClick={() => scrollToElement("reviews-section")}
        />

        {/* Section 3: Size Selector Module */}
        <SizeSelector
          skus={PEGASUS_43_SKUS}
          sizeUnit={sizeUnit}
          sizeGender={sizeGender}
          hideGenderToggle={hideGenderToggle}
          selectedSku={selectedSku}
          validationError={validationError}
          notifiedSkus={notifiedSkus}
          onChangeUnit={setSizeUnit}
          onChangeGender={setSizeGender}
          onSelectSku={handleSelectSku}
          onOpenSizeGuide={() => setActiveSheet("size-guide")}
        />

        {/* Section 4: Tech Copy & Performance Details */}
        <TechSpecs />

        {/* Section 5: Customer Reviews & Fit Scale */}
        <ReviewsSection onReadAllReviews={() => setActiveSheet("reviews")} />
      </main>

      {/* Section 6: Sticky Bottom Action Bar (76px) */}
      <StickyActionBar
        selectedSku={selectedSku}
        isAddedFeedback={addedFeedback}
        isNotified={selectedSku ? Boolean(notifiedSkus[selectedSku.sku]) : false}
        isWishlisted={isWishlisted}
        onToggleWishlist={() => setIsWishlisted((prev) => !prev)}
        onActionClick={handlePrimaryAction}
      />

      {/* In-page sheets (Size Guide / All Reviews / Search / Bag) */}
      <PdpSheets
        activeSheet={activeSheet}
        bagItems={bagItems}
        sizeGender={sizeGender}
        sizeUnit={sizeUnit}
        onClose={() => setActiveSheet("none")}
        onJumpToSection={scrollToElement}
      />
    </div>
  );
}
