# Nike Pegasus 43 (`375px`) — Vercel Slow 4G Mobile Audit & Verification Report

**Live Deployment:** [https://nike-pegasus-43-theta.vercel.app/](https://nike-pegasus-43-theta.vercel.app/)  
**Product:** Nike Pegasus 43 (`HV7521-001`, Black/White-Volt, `$140.00`)  
**Target Profile:** `375 × 812` CSS px, `3×` DPR, `mobile: true`, Slow 4G + `4×` CPU slowdown  
**Speed Budget (`speed-budget.json`):**
- `performance_score_min`: `90`
- `size_grid_shift_px_max`: `0`
- `size_button_min_px`: `44`

---

## 1. Live Vercel Lighthouse Mobile Audit (`simulated` Slow 4G + `4×` CPU)

Audited target: [`https://nike-pegasus-43-theta.vercel.app/`](https://nike-pegasus-43-theta.vercel.app/)  
Settings: `formFactor: mobile`, `throttlingMethod: simulate`, `rttMs: 150`, `throughputKbps: 1638.4`, `cpuSlowdownMultiplier: 4`, `screenEmulation: 375 × 812 @ 3x DPR`.  
Raw JSON artifact: [`lighthouse-slow4g.json`](./lighthouse-slow4g.json)

| Category / Metric | Measured Value | Budget / Target | Result |
|---|---|---|---|
| **Performance Score** | **98** | `>= 90` | **PASS** |
| **Accessibility Score** | **100** | `100` | **PASS** |
| **Best Practices Score** | **100** | `100` | **PASS** |
| **SEO Score** | **100** | `100` | **PASS** |
| **Cumulative Layout Shift (CLS)** | **0** | `0` | **PASS** |
| **First Contentful Paint (FCP)** | **1.0 s** (`957 ms`) | — | **PASS** |
| **Largest Contentful Paint (LCP)** | **1.6 s** (`1626 ms`) | — | **PASS** |
| **Total Blocking Time (TBT)** | **160 ms** (`160.5 ms`) | — | **PASS** |
| **Speed Index** | **1.6 s** (`1582 ms`) | — | **PASS** |
| **Time to Interactive (TTI)** | **2.1 s** (`2102 ms`) | — | **PASS** |

---

## 2. Live Vercel `375 × 812` Skeleton Alignment & Stock Verification

- **Skeleton (`/?skeleton=1`) vs. Live (`/`):** `[data-testid="size-grid"]` measured at identical **`y = 764.66 px`** (`height = 509.96 px`) across both views (**`0 px` vertical delta**).
- **Disabled Loading Controls:** Inside `[role="status"][aria-busy="true"]`, `38 / 38` interactive buttons render disabled (`disabled` + `aria-disabled="true"`) alongside the icon-free `#F6F6F6` hero box, locked typographic bars, and `32px` (`31.99 × 31.99 px`) circular `Colorway` skeleton swatch.
- **UI & Assets:** Hero `[data-testid="main-photo"]` (`360 × 360 px`) serves the studio `Black/White-Volt` lateral shot featuring the white Nike Swoosh (`0` console errors, `0` failed requests, `0 px` horizontal overflow); `[data-testid="colorway-option"]` renders the `32px` circular diagonal multi-stop swatch (`#111111`, `#FFFFFF`, `#CEFF00`) with only the selected display name shown in the `Colorway` header.
- **8 December 2026 Stock Breakdown (`26` sizes, `815` total units):**
  - **`in_stock` (`10` sizes, 795 units):** `M 5.5 / W 7` (9), `M 6.5 / W 8` (18), `M 7 / W 8.5` (46), `M 7.5 / W 9` (87), `M 8 / W 9.5` (124), `M 9.5 / W 11` (142), `M 10.5 / W 12` (168), `M 11 / W 12.5` (111), `M 12 / W 13.5` (63), `M 12.5 / W 14` (27).
  - **`low_stock` (`7` sizes, 20 units):** `M 3.5 / W 5` (1), `M 4 / W 5.5` (2), `M 5 / W 6.5` (4), `M 8.5 / W 10` (3), `M 13 / W 14.5` (5), `M 13.5 / W 15` (2), `M 14.5 / W 16` (3).
  - **`sold_out` (`9` sizes, `0` units):** `M 4.5 / W 6`, `M 6 / W 7.5`, `M 9 / W 10.5`, `M 10 / W 11.5`, `M 11.5 / W 13`, `M 14 / W 15.5`, `M 15 / W 16.5`, `M 15.5 / W 17`, `M 16 / W 17.5`.
- **Interactive Size Matrix Checks:**
  - Forced click on sold-out `M 4.5 / W 6` (`disabled === true`) triggers zero selection.
  - Tapping low-stock `M 3.5 / W 5` activates `aria-checked="true"` and updates the `36px` status bar to `"Only a few left: 1 remaining."`.

---

## 3. Repository Automated Test Check

Run `npm test` (`tests/pdp-stock-and-budget.test.mjs`) to verify the `26`-size stock snapshot invariants (`10` in stock, `7` low stock, `9` sold out, `815` units), Lighthouse budget pass criteria, Swoosh image assets, and `>= 44px` touch target classes.

---

## 4. Visual Evidence (`./screenshots/`)

- [01-semantic-skeleton-375x812.png](./screenshots/01-semantic-skeleton-375x812.png) — Icon-free loading skeleton (`/?skeleton=1`) with locked height bars and `32px` circular colorway pulse placeholder (`aria-busy="true"`)
- [02-live-pdp-default-375x812.png](./screenshots/02-live-pdp-default-375x812.png) — Live `375 × 812` PDP default view featuring the Nike Swoosh hero photo and compact circular `Black/White-Volt` swatch
- [03-live-pdp-low-stock-selected-375x812.png](./screenshots/03-live-pdp-low-stock-selected-375x812.png) — Tapped low-stock `M 3.5 / W 5` (`"Only a few left: 1 remaining."`) alongside crossed-out sold-out sizes and sticky `Add to Bag` bar
- [04-size-grid-3col-375x812.png](./screenshots/04-size-grid-3col-375x812.png) — Unselected 3-column `26`-size matrix (`M 3.5 / W 5` – `M 16 / W 17.5`)
