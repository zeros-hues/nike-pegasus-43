import rawSizes from "./pegasus43Sizes.json";

export type StockStatus = "in_stock" | "low_stock" | "sold_out";

export interface ShoeSizeSku {
  sku: string;
  style_code: string;
  product_name: string;
  colorway: string;
  price: number;
  size_label: string;
  size_us_men: number;
  size_us_women: number;
  size_eu: string;
  display_order: number;
  in_stock: boolean;
  stock_quantity: number;
  stock_status: StockStatus;
  launch_date: string;
}

export interface HeroSlide {
  id: string;
  label: string;
  src: string;
  alt: string;
}

export interface ColorwayVariant {
  id: string;
  styleCode: string;
  colorwayName: string;
  colorStops: string[];
  heroSlides: HeroSlide[];
  priceFormatted: string;
  inStock: boolean;
  skus: ShoeSizeSku[];
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface CommonFactorItem {
  factor: string;
  sentiment: string;
}

export interface RunnerReview {
  id: string;
  author: string;
  rating: number;
  runnerType: string;
  sizeBought: string;
  fitRating: "Runs Small" | "True to Size" | "Runs Large";
  date: string;
  comment: string;
}

export interface CarouselShoeItem {
  id: string;
  name: string;
  subtitle: string;
  imageSrc: string;
  tag?: string;
  priceFormatted: string;
  compareAtPriceFormatted?: string;
  discountText?: string;
}

export const PEGASUS_43_SKUS: ShoeSizeSku[] = [...(rawSizes as ShoeSizeSku[])].sort(
  (a, b) => a.display_order - b.display_order
);

export const PRODUCT_META = {
  name: "Nike Pegasus 43",
  category: "Road Running Shoes",
  colorway: "Black/White-Volt",
  priceFormatted: "$140.00",
  styleCode: "HV7521-001",
  launchDate: "2026-12-10",
  ratingAverage: 4.8,
  reviewCount: 273,
} as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "lateral",
    label: "Lateral Profile",
    src: "/images/pegasus-43/black-white-volt-lateral.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt lateral side view with Nike Swoosh",
  },
  {
    id: "medial",
    label: "Medial Profile",
    src: "/images/pegasus-43/black-white-volt-medial.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt medial arch view with Nike Swoosh",
  },
  {
    id: "top-down",
    label: "Top-Down View",
    src: "/images/pegasus-43/black-white-volt-top-down.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt top-down pair view",
  },
  {
    id: "heel",
    label: "Heel Detail",
    src: "/images/pegasus-43/black-white-volt-heel.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt rear heel angle with Nike Swoosh",
  },
  {
    id: "outsole",
    label: "Waffle Outsole",
    src: "/images/pegasus-43/05-outsole.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt rubber outsole tread",
  },
];

const COLORWAY_PALETTE_MAP: Record<string, string[]> = {
  "Black/White-Volt": ["#111111", "#FFFFFF", "#CEFF00"],
};

const STYLE_SLIDES_MAP: Record<string, HeroSlide[]> = {
  "HV7521-001": HERO_SLIDES,
};

function buildColorwayVariantsFromStock(
  skus: ShoeSizeSku[]
): ColorwayVariant[] {
  const groups = new Map<string, ShoeSizeSku[]>();
  for (const sku of skus) {
    const existing = groups.get(sku.style_code);
    if (existing) {
      existing.push(sku);
    } else {
      groups.set(sku.style_code, [sku]);
    }
  }

  return Array.from(groups.entries()).map(([styleCode, groupSkus]) => {
    const first = groupSkus[0];
    return {
      id: styleCode,
      styleCode,
      colorwayName: first.colorway,
      colorStops: COLORWAY_PALETTE_MAP[first.colorway] ?? ["#111111"],
      heroSlides: STYLE_SLIDES_MAP[styleCode] ?? HERO_SLIDES,
      priceFormatted: `$${first.price.toFixed(2)}`,
      inStock: groupSkus.some(
        (item) => item.in_stock && item.stock_status !== "sold_out"
      ),
      skus: groupSkus,
    };
  });
}

export const COLORWAY_VARIANTS: ColorwayVariant[] =
  buildColorwayVariantsFromStock(PEGASUS_43_SKUS);

export const TECH_OVERVIEW =
  "Springy ReactX foam pairs with dual Air Zoom units in the forefoot and heel for an energized stride across daily road miles. Breathable engineered mesh trims weight while locking down your midfoot.";

export const KEY_SPECS: ProductSpecItem[] = [
  { label: "Heel-to-Toe Drop", value: "10 mm" },
  { label: "Weight", value: "~297 g (10.5 oz)" },
  { label: "Cushioning", value: "ReactX + Dual Air Zoom" },
  { label: "Surface", value: "Road" },
];

export const ACCORDION_DETAILS = [
  {
    id: "materials",
    title: "Materials & Care",
    body: "Engineered single-layer mesh upper with reflective heel and midfoot details. Midsole crafted with ReactX foam (13% more responsive than prior foam) and high-abrasion waffle rubber outsole. Spot clean with mild soap and cold water; air dry away from direct heat.",
  },
  {
    id: "shipping",
    title: "Shipping & Free Returns",
    body: "Complimentary standard shipping for Nike Members and free 60-day wear-test returns. Unworn or road-tested pairs may be returned within 60 days of delivery with prepaid return labeling.",
  },
] as const;

export const COMMON_FACTORS: CommonFactorItem[] = [
  { factor: "Comfort", sentiment: "Good" },
  { factor: "Color", sentiment: "Accurate" },
  { factor: "Cushioning", sentiment: "Responsive" },
  { factor: "Breathability", sentiment: "High" },
];

export const POLICY_ACCORDIONS = [
  {
    id: "vendor-details",
    title: "Vendor Details",
    body: "Manufactured and imported by Nike Global Trading B.V. Official Nike India fulfillment partner dispatches sealed, serialized pairs with full manufacturer warranty.",
  },
  {
    id: "return-exchange-policy",
    title: "Return And Exchange Policy",
    body: "Unworn items in original packaging are eligible for complimentary 14-day return pickup or one-click size exchange. Nike Members receive extended 60-day wear-test return coverage.",
  },
] as const;

export const MORE_ROAD_RUNNING_ITEMS: CarouselShoeItem[] = [
  {
    id: "pegasus-plus",
    name: "Nike Pegasus Plus",
    subtitle: "Men's Road Running Shoes",
    imageSrc: "/images/cross-sell/pegasus-plus.jpg",
    tag: "Just In",
    priceFormatted: "$180.00",
  },
  {
    id: "vomero-18",
    name: "Nike Vomero 18",
    subtitle: "Men's Road Running Shoes",
    imageSrc: "/images/cross-sell/vomero-18.jpg",
    priceFormatted: "$144.00",
    compareAtPriceFormatted: "$160.00",
    discountText: "10% off",
  },
  {
    id: "structure-26",
    name: "Nike Structure 26",
    subtitle: "Supportive Road Running Shoes",
    imageSrc: "/images/cross-sell/structure-26.jpg",
    tag: "Just In",
    priceFormatted: "$140.00",
  },
  {
    id: "winflo-11",
    name: "Nike Winflo 11",
    subtitle: "Road Running Shoes",
    imageSrc: "/images/cross-sell/winflo-11.jpg",
    priceFormatted: "$92.00",
    compareAtPriceFormatted: "$110.00",
    discountText: "16% off",
  },
];

export const RECENTLY_VIEWED_ITEMS: CarouselShoeItem[] = [
  {
    id: "pegasus-trail-5",
    name: "Nike Pegasus Trail 5",
    subtitle: "Men's Trail Running Shoes",
    imageSrc: "/images/cross-sell/pegasus-trail-5.jpg",
    tag: "Just In",
    priceFormatted: "$150.00",
  },
  {
    id: "infinity-rn-4",
    name: "Nike InfinityRN 4",
    subtitle: "Men's Road Running Shoes",
    imageSrc: "/images/cross-sell/infinity-rn-4.jpg",
    priceFormatted: "$136.00",
    compareAtPriceFormatted: "$160.00",
    discountText: "15% off",
  },
  {
    id: "vaporfly-3",
    name: "Nike Vaporfly 3",
    subtitle: "Men's Road Racing Shoes",
    imageSrc: "/images/cross-sell/vaporfly-3.jpg",
    tag: "Just In",
    priceFormatted: "$260.00",
  },
  {
    id: "pegasus-41",
    name: "Nike Pegasus 41",
    subtitle: "Road Running Shoes",
    imageSrc: "/images/pegasus-43/white-blue-crimson-lateral.jpg",
    priceFormatted: "$119.00",
    compareAtPriceFormatted: "$140.00",
    discountText: "15% off",
  },
];

export const VERIFIED_REVIEWS: RunnerReview[] = [
  {
    id: "rev-1",
    author: "Maya K.",
    rating: 5,
    runnerType: "Daily Trainer · 35 mi/wk",
    sizeBought: "M 7.5 / W 9",
    fitRating: "True to Size",
    date: "Nov 2026",
    comment:
      "Immediate step-in comfort with a noticeable bounce off the forefoot Air Zoom unit. Upper breathes cleanly on tempo mornings.",
  },
  {
    id: "rev-2",
    author: "Devon R.",
    rating: 5,
    runnerType: "Marathon Prep · 50 mi/wk",
    sizeBought: "M 10.5 / W 12",
    fitRating: "True to Size",
    date: "Nov 2026",
    comment:
      "Rock-solid heel lockdown and smooth transition on wet asphalt. Black/White-Volt colorway pops under streetlights.",
  },
  {
    id: "rev-3",
    author: "Elena T.",
    rating: 5,
    runnerType: "5K & Tempo · 20 mi/wk",
    sizeBought: "M 6.5 / W 8",
    fitRating: "True to Size",
    date: "Nov 2026",
    comment:
      "Zero break-in needed out of the box. ReactX foam feels protective on concrete without losing road feel.",
  },
  {
    id: "rev-4",
    author: "Chris L.",
    rating: 4,
    runnerType: "Recovery Miles · 25 mi/wk",
    sizeBought: "M 9 / W 10.5",
    fitRating: "True to Size",
    date: "Nov 2026",
    comment:
      "True to size across the toe box with reliable midfoot containment. Waffle grip holds steady on damp pavement.",
  },
];
