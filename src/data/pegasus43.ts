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
    src: "/images/pegasus-43/01-lateral.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt lateral side view",
  },
  {
    id: "medial",
    label: "Medial Profile",
    src: "/images/pegasus-43/02-medial.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt medial arch view",
  },
  {
    id: "top-down",
    label: "Top-Down View",
    src: "/images/pegasus-43/03-top-down.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt top-down pair view",
  },
  {
    id: "heel",
    label: "Heel Detail",
    src: "/images/pegasus-43/04-heel.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt rear heel angle",
  },
  {
    id: "outsole",
    label: "Waffle Outsole",
    src: "/images/pegasus-43/05-outsole.jpg",
    alt: "Nike Pegasus 43 Black/White-Volt rubber outsole tread",
  },
];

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
