# Nike Pegasus 43 (`375px`) — Vercel Slow 4G Mobile Audit & Comparison Report

**Live Deployment:** [https://nike-pegasus-43-theta.vercel.app/](https://nike-pegasus-43-theta.vercel.app/)  
**Comparison Baseline:** [https://www.nike.in/nike-pegasus-42-men-s-road-running-shoes/p/27763446](https://www.nike.in/nike-pegasus-42-men-s-road-running-shoes/p/27763446) (current Nike Pegasus Road Running Shoe PDP reached from `nike.com` in this region)  
**Product:** Nike Pegasus 43 (`HV7521-001`, Black/White-Volt, `$140.00`)  
**Target Profile:** `375 × 812` CSS px, `3×` DPR, `mobile: true`, Slow 4G + `4×` CPU slowdown  
**Speed Budget (`speed-budget.json`):** `performance_score_min: 90` · `size_grid_shift_px_max: 0` · `size_button_min_px: 44`

---

## 1. Side-by-Side Slow 4G Mobile Benchmark (Vercel App vs. Current Nike Shoe Page)

Both pages were audited under identical `npx lighthouse` Slow 4G mobile throttling (`formFactor: mobile`, `throttlingMethod: simulate`, `rttMs: 150`, `throughputKbps: 1638.4`, `cpuSlowdownMultiplier: 4`, `375 × 812 @ 3x DPR`).

| Category / Metric | Our Vercel App (`nike-pegasus-43-theta.vercel.app`) | Current Nike PDP (`nike.in` Pegasus 42) | Delta / Notes |
|---|---|---|---|
| **Performance Score** | **98** (`PASS`, `>= 90`) | **59** (`FAIL` vs. budget) | **+39 pts** faster |
| **Accessibility Score** | **100** | **87** | **+13 pts** |
| **Best Practices** | **100** | **73** | **+27 pts** |
| **SEO Score** | **100** | **0** | **+100 pts** |
| **Cumulative Layout Shift (CLS)** | **0** | **0** | Same CLS (`0`) |
| **First Contentful Paint (FCP)** | **1.0 s** (`957 ms`) | **1.4 s** (`1365 ms`) | **-408 ms** faster |
| **Largest Contentful Paint (LCP)** | **1.6 s** (`1626 ms`) | **2.9 s** (`2902 ms`) | **-1.3 s** faster |
| **Total Blocking Time (TBT)** | **160 ms** (`160.5 ms`) | **5,220 ms** (`5217.5 ms`) | **-5,057 ms** less main-thread block |
| **Speed Index** | **1.6 s** (`1582 ms`) | **6.0 s** (`6044 ms`) | **-4.4 s** faster visual readiness |
| **Time to Interactive (TTI)** | **2.1 s** (`2102 ms`) | **22.4 s** (`22430 ms`) | **-20.3 s** faster to interactive |
| **Size-Grid `y` Shift** | **`0.00 px`** (`/?skeleton=1` `764.66px` vs `/` `764.66px`) | **`0.00 px`** single load (`823.59px`); **`+21.99 px` to `+32.00 px`** across colorway pages (`791.59px` -> `813.59px` `"Just In"` badge; `823.59px` discount copy) | Locked header heights prevent cross-variant vertical shift |
| **Sizes Displayed** | **26** (`10` in stock, `7` low stock, `9` sold out; `48px` height) | **7** (`UK 6` – `UK 12`, `2` in stock / `5` sold out on `p/27763446`; `48px` height) | Full 26-size US/EU matrix visible cleanly |

Raw artifacts: [`lighthouse-slow4g.json`](./lighthouse-slow4g.json) · [`lighthouse-nike-live.json`](./lighthouse-nike-live.json)

---

## 2. Live Vercel `375 × 812` Skeleton Alignment & Stock Verification

- **Skeleton (`/?skeleton=1`) vs. Live (`/`):** `[data-testid="size-grid"]` measured at identical **`y = 764.66 px`** (`height = 509.96 px`) across both views (**`0.00 px` delta**).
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

## 3. Automated CI & Speed-Budget Checks

- **Local & CI Script:** `npm test` ([`tests/pdp-stock-and-budget.test.mjs`](../../tests/pdp-stock-and-budget.test.mjs)) + `npm run test:budget` ([`scripts/check-speed-budget.mjs`](../../scripts/check-speed-budget.mjs)) enforce [`speed-budget.json`](../../speed-budget.json) (`performance_score_min: 90`, `size_grid_shift_px_max: 0`, `size_button_min_px: 44`).
- **Vercel Preview & PR Gate:** [`.github/workflows/vercel-preview-speed-check.yml`](../../.github/workflows/vercel-preview-speed-check.yml) automatically runs `npm test` + Slow 4G mobile `npx lighthouse` + `check-speed-budget.mjs` on every `pull_request` / `push` and on every Vercel `deployment_status` preview/production deploy before changes go live.

---

## 4. Reproducible Vercel Launch & Lighthouse Prompt

Saved in [`prompts/vercel-launch-and-lighthouse.md`](../../prompts/vercel-launch-and-lighthouse.md):

```text
Verify the live Vercel deployment for the Nike Pegasus 43 (375px Mobile PDP) at `<YOUR_VERCEL_URL>` (auto-deployed from `main`), refresh the Slow 4G mobile Lighthouse audit and UI screenshots to reflect the latest Swoosh imagery, 32px circular colorway swatch, and 8 December 2026 stock snapshot, verify repository tests and CI checks against `speed-budget.json`, and publish the live submission in `README.md`.

1. Verify all 26 sizes (`M 3.5 / W 5` through `M 16 / W 17.5`) match `src/data/pegasus43Sizes.json` (10 in_stock, 7 low_stock, 9 sold_out, 815 total units), `>= 44px` tap targets, and non-selectable crossed-out sold-out tiles.
2. Run Slow 4G mobile Lighthouse (`375x812`, `3x` DPR, `rttMs=150`, `throughputKbps=1638.4`, `cpuSlowdownMultiplier=4`) against `<YOUR_VERCEL_URL>`, save `reports/slow-4g-mobile/lighthouse-slow4g.json`, run `npm test` and `npm run test:budget` (`scripts/check-speed-budget.mjs`), verify `0px` `[data-testid="size-grid"]` vertical delta between `/?skeleton=1` and `/`, and compare side-by-side against the current live Nike Pegasus PDP on `nike.com`/`nike.in`.
3. Capture updated `375x812` screenshots under `reports/slow-4g-mobile/screenshots/`:
   - `01-semantic-skeleton-375x812.png` (`/?skeleton=1`)
   - `02-live-pdp-default-375x812.png` (`/` with Swoosh + 32px circular colorway swatch)
   - `03-live-pdp-low-stock-selected-375x812.png` (low-stock `M 3.5 / W 5` tapped)
   - `04-size-grid-3col-375x812.png` (unselected 26-size matrix)
4. Keep `.github/workflows/vercel-preview-speed-check.yml` active for every Vercel preview deploy, update `reports/slow-4g-mobile/slow-4g-throttle-report.md` and `README.md` with the live URL at the top and this prompt, verify `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run test:budget`, and `npm run build`, and push to `origin/main`.
```

---

## 5. Visual Evidence (`./screenshots/`)

- [01-semantic-skeleton-375x812.png](./screenshots/01-semantic-skeleton-375x812.png) — Icon-free loading skeleton (`/?skeleton=1`) with locked height bars and `32px` circular colorway pulse placeholder (`aria-busy="true"`)
- [02-live-pdp-default-375x812.png](./screenshots/02-live-pdp-default-375x812.png) — Live `375 × 812` PDP default view featuring the Nike Swoosh hero photo and compact circular `Black/White-Volt` swatch
- [03-live-pdp-low-stock-selected-375x812.png](./screenshots/03-live-pdp-low-stock-selected-375x812.png) — Tapped low-stock `M 3.5 / W 5` (`"Only a few left: 1 remaining."`) alongside crossed-out sold-out sizes and sticky `Add to Bag` bar
- [04-size-grid-3col-375x812.png](./screenshots/04-size-grid-3col-375x812.png) — Unselected 3-column `26`-size matrix (`M 3.5 / W 5` – `M 16 / W 17.5`)
- [05-live-nike-pegasus-comparison-375x812.png](./screenshots/05-live-nike-pegasus-comparison-375x812.png) — Live Nike (`nike.in`) Pegasus 42 benchmarked PDP (`Select Size` & sold-out states at `375 × 812`)
