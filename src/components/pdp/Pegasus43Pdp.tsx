"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  COLORWAY_VARIANTS,
  MORE_ROAD_RUNNING_ITEMS,
  PRODUCT_META,
  RECENTLY_VIEWED_ITEMS,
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
import { DeliveryTrustSection } from "./DeliveryTrustSection";
import { ReviewsSection } from "./ReviewsSection";
import { ProductCarouselSection } from "./ProductCarouselSection";
import { StickyActionBar, type StickyCtaMode } from "./StickyActionBar";
import { PdpSheets, type ActiveSheet, type BagItem } from "./PdpSheets";
import { PdpSkeleton } from "./PdpSkeleton";

export function Pegasus43Pdp() {
  const [isReady, setIsReady] = useState(false);
  const [showSkeletonPreview, setShowSkeletonPreview] = useState(false);
  const [isSimulatedLoading, setIsSimulatedLoading] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeVariantId, setActiveVariantId] = useState<string>(
    COLORWAY_VARIANTS[0].id
  );
  const [sizeUnit, setSizeUnit] = useState<SizeUnit>("US");
  const [selectedSku, setSelectedSku] = useState<ShoeSizeSku | null>(null);
  const [selectedSoldOutSku, setSelectedSoldOutSku] =
    useState<ShoeSizeSku | null>(null);
  const [validationError, setValidationError] = useState(false);
  const [validationShakeNonce, setValidationShakeNonce] = useState(0);
  const [reviewsPulseNonce, setReviewsPulseNonce] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistedCarouselIds, setWishlistedCarouselIds] = useState<
    Record<string, boolean>
  >({});
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [notifyFeedback, setNotifyFeedback] = useState(false);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>("none");

  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const simLoadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuTapRef = useRef<{ count: number; lastAt: number }>({
    count: 0,
    lastAt: 0,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("skeleton") === "1") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional URL preview switch for skeleton inspection
      setShowSkeletonPreview(true);
    }
    setIsReady(true);

    let rafId = 0;
    const updateScrollState = () => {
      rafId = 0;
      const nextScrolled = window.scrollY > 12;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
      if (simLoadingTimerRef.current) {
        clearTimeout(simLoadingTimerRef.current);
      }
    };
  }, []);

  if (showSkeletonPreview || isSimulatedLoading) {
    return <PdpSkeleton />;
  }

  const activeVariant =
    COLORWAY_VARIANTS.find((v) => v.id === activeVariantId) ??
    COLORWAY_VARIANTS[0];

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const getScrollBehavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
      if (id === "reviews-section") {
        setReviewsPulseNonce((prev) => prev + 1);
      }
    }
  };

  const scheduleFeedbackReset = (setter: (value: boolean) => void) => {
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = setTimeout(() => {
      setter(false);
    }, 1800);
  };

  const handleSelectVariant = (variant: ColorwayVariant) => {
    if (!variant.inStock) return;
    setActiveVariantId(variant.id);
    setValidationError(false);
    setAddedFeedback(false);
    setNotifyFeedback(false);
    setSelectedSoldOutSku(null);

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
    setSelectedSoldOutSku(null);
    setSelectedSku(sku);
    setValidationError(false);
    setAddedFeedback(false);
    setNotifyFeedback(false);
  };

  const handleSelectSoldOutSku = (sku: ShoeSizeSku) => {
    if (sku.stock_status !== "sold_out") return;
    setSelectedSku(null);
    setSelectedSoldOutSku(sku);
    setValidationError(false);
    setAddedFeedback(false);
    setNotifyFeedback(false);
  };

  const handlePrimaryAction = () => {
    if (selectedSoldOutSku) {
      setNotifyFeedback(true);
      scheduleFeedbackReset(setNotifyFeedback);
      return;
    }

    if (!selectedSku) {
      setValidationError(true);
      setValidationShakeNonce((prev) => prev + 1);
      const sizeEl = document.getElementById("size-selector");
      if (sizeEl) {
        sizeEl.scrollIntoView({
          behavior: getScrollBehavior(),
          block: "center",
        });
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
    scheduleFeedbackReset(setAddedFeedback);
  };

  const toggleCarouselWishlist = (itemId: string) => {
    setWishlistedCarouselIds((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const ctaMode: StickyCtaMode = (() => {
    if (notifyFeedback) return "notified";
    if (selectedSoldOutSku) return "notify";
    if (addedFeedback) return "added";
    return "add";
  })();

  const handleMenuTap = () => {
    const now = Date.now();
    const withinWindow = now - menuTapRef.current.lastAt <= 650;
    const nextCount = withinWindow ? menuTapRef.current.count + 1 : 1;
    menuTapRef.current = { count: nextCount, lastAt: now };

    if (nextCount >= 3) {
      menuTapRef.current = { count: 0, lastAt: 0 };
      setActiveSheet("none");
      setIsSimulatedLoading(true);
      if (simLoadingTimerRef.current) {
        clearTimeout(simLoadingTimerRef.current);
      }
      simLoadingTimerRef.current = setTimeout(() => {
        setIsSimulatedLoading(false);
        simLoadingTimerRef.current = null;
      }, 6000);
    }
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
        isScrolled={isScrolled}
        disabled={!isReady}
        onSearchClick={() => setActiveSheet("search")}
        onMenuClick={handleMenuTap}
      />

      <main className="pb-[104px]">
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
          selectedSoldOutSku={selectedSoldOutSku}
          validationError={validationError}
          validationShakeNonce={validationShakeNonce}
          disabled={!isReady}
          onChangeUnit={setSizeUnit}
          onSelectSku={handleSelectSku}
          onSelectSoldOutSku={handleSelectSoldOutSku}
          onOpenSizeGuide={() => setActiveSheet("size-guide")}
        />

        {/* Section 4: Tech Copy & Performance Details */}
        <TechSpecs
          styleCode={activeVariant.styleCode}
          colorway={activeVariant.colorwayName}
          disabled={!isReady}
        />

        {/* Delivery Check & Purchase Trust Module */}
        <DeliveryTrustSection
          disabled={!isReady}
          onOpenReturnKnowMore={() => setActiveSheet("return-policy")}
          onOpenDeliveryKnowMore={() => setActiveSheet("delivery-info")}
        />

        {/* Section 5: Customer Reviews & Fit Scale */}
        <ReviewsSection
          reviewsPulseNonce={reviewsPulseNonce}
          disabled={!isReady}
          onReadAllReviews={() => setActiveSheet("reviews")}
        />

        {/* Section 6: Category Cross-Sell Carousel */}
        <ProductCarouselSection
          id="more-road-running"
          heading="More From Road Running"
          items={MORE_ROAD_RUNNING_ITEMS}
          wishlistedIds={wishlistedCarouselIds}
          disabled={!isReady}
          onToggleWishlist={toggleCarouselWishlist}
        />

        {/* Section 7: Recently Viewed Carousel */}
        <ProductCarouselSection
          id="recently-viewed"
          heading="Recently Viewed"
          items={RECENTLY_VIEWED_ITEMS}
          wishlistedIds={wishlistedCarouselIds}
          disabled={!isReady}
          onToggleWishlist={toggleCarouselWishlist}
        />
      </main>

      {/* Section 6: Sticky Bottom Action Bar (76px) */}
      <StickyActionBar
        ctaMode={ctaMode}
        isWishlisted={isWishlisted}
        isScrolled={isScrolled}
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
