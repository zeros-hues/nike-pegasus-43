"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  COLORWAY_VARIANTS,
  PRODUCT_META,
  type ColorwayVariant,
  type ShoeSizeSku,
} from "@/data/pegasus43";
import { TopNav } from "./TopNav";
import { HeroCarousel } from "./HeroCarousel";
import { ProductHeader } from "./ProductHeader";
import { ColorVariantSelector } from "./ColorVariantSelector";
import {
  SizeSelector,
  formatSkuLabel,
  type SizeUnit,
} from "./SizeSelector";
import { TechSpecs } from "./TechSpecs";
import { ReviewsSection } from "./ReviewsSection";
import { StickyActionBar } from "./StickyActionBar";
import { PdpSheets, type ActiveSheet, type BagItem } from "./PdpSheets";
import { PdpSkeleton } from "./PdpSkeleton";

export function Pegasus43Pdp() {
  const [isReady, setIsReady] = useState(false);
  const [showSkeletonPreview, setShowSkeletonPreview] = useState(false);
  const [activeVariantId, setActiveVariantId] = useState<string>(
    COLORWAY_VARIANTS[0].id
  );
  const [sizeUnit, setSizeUnit] = useState<SizeUnit>("US");
  const [selectedSku, setSelectedSku] = useState<ShoeSizeSku | null>(null);
  const [validationError, setValidationError] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>("none");

  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("skeleton") === "1") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional URL preview switch for skeleton inspection
      setShowSkeletonPreview(true);
    }
    setIsReady(true);

    return () => {
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  if (showSkeletonPreview) {
    return <PdpSkeleton />;
  }

  const activeVariant =
    COLORWAY_VARIANTS.find((v) => v.id === activeVariantId) ??
    COLORWAY_VARIANTS[0];

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectVariant = (variant: ColorwayVariant) => {
    if (!variant.inStock) return;
    setActiveVariantId(variant.id);
    setValidationError(false);
    setAddedFeedback(false);

    if (selectedSku) {
      const matchingSku = variant.skus.find(
        (s) => s.display_order === selectedSku.display_order
      );
      if (matchingSku && matchingSku.stock_status !== "sold_out") {
        setSelectedSku(matchingSku);
      } else {
        setSelectedSku(null);
      }
    }
  };

  const handleSelectSku = (sku: ShoeSizeSku) => {
    if (sku.stock_status === "sold_out") return;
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

    const chosenLabel = formatSkuLabel(selectedSku, sizeUnit);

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
      aria-busy={!isReady}
      className="w-full max-w-[375px] mx-auto bg-[#FFFFFF] min-h-dvh min-[376px]:border-x min-[376px]:border-[#E5E5E5] relative"
    >
      <a
        href="#size-selector"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#111111] focus:text-[#FFFFFF] focus:text-[14px] focus:font-medium"
      >
        Skip to size selection
      </a>

      {/* Section 0: Top Navigation Bar (56px) */}
      <TopNav
        bagCount={bagCount}
        disabled={!isReady}
        onBackClick={() => scrollToElement("top")}
        onSearchClick={() => setActiveSheet("search")}
        onBagClick={() => setActiveSheet("bag")}
      />

      <main className="pb-[84px]">
        {/* Section 1: Hero Photo Carousel (375x375px, 1:1) */}
        <HeroCarousel
          slides={activeVariant.heroSlides}
          variantKey={activeVariant.id}
        />

        {/* Section 2: Product Header & Price */}
        <ProductHeader
          name={PRODUCT_META.name}
          category={PRODUCT_META.category}
          colorway={activeVariant.colorwayName}
          priceFormatted={activeVariant.priceFormatted}
          ratingAverage={PRODUCT_META.ratingAverage}
          reviewCount={PRODUCT_META.reviewCount}
          disabled={!isReady}
          onRatingClick={() => scrollToElement("reviews-section")}
        />

        {/* Colorway Variant Selector (single & multi-color ready) */}
        <ColorVariantSelector
          variants={COLORWAY_VARIANTS}
          activeVariant={activeVariant}
          disabled={!isReady}
          onSelectVariant={handleSelectVariant}
        />

        {/* Section 3: Size Selector Module */}
        <SizeSelector
          skus={activeVariant.skus}
          sizeUnit={sizeUnit}
          selectedSku={selectedSku}
          validationError={validationError}
          disabled={!isReady}
          onChangeUnit={setSizeUnit}
          onSelectSku={handleSelectSku}
          onOpenSizeGuide={() => setActiveSheet("size-guide")}
        />

        {/* Section 4: Tech Copy & Performance Details */}
        <TechSpecs
          styleCode={activeVariant.styleCode}
          colorway={activeVariant.colorwayName}
          disabled={!isReady}
        />

        {/* Section 5: Customer Reviews & Fit Scale */}
        <ReviewsSection
          disabled={!isReady}
          onReadAllReviews={() => setActiveSheet("reviews")}
        />
      </main>

      {/* Section 6: Sticky Bottom Action Bar (76px) */}
      <StickyActionBar
        isAddedFeedback={addedFeedback}
        isWishlisted={isWishlisted}
        disabled={!isReady}
        onToggleWishlist={() => setIsWishlisted((prev) => !prev)}
        onActionClick={handlePrimaryAction}
      />

      {/* In-page sheets (Size Guide / All Reviews / Search / Bag) */}
      <PdpSheets
        activeSheet={activeSheet}
        bagItems={bagItems}
        onClose={() => setActiveSheet("none")}
        onJumpToSection={scrollToElement}
      />
    </div>
  );
}
