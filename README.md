# Nike Pegasus 43 — 375px Mobile PDP

**Live Vercel App:** [https://nike-pegasus-43-theta.vercel.app/](https://nike-pegasus-43-theta.vercel.app/)  
**Loading Skeleton Preview:** [https://nike-pegasus-43-theta.vercel.app/?skeleton=1](https://nike-pegasus-43-theta.vercel.app/?skeleton=1)  
**Slow 4G Mobile Report:** [reports/slow-4g-mobile/slow-4g-throttle-report.md](./reports/slow-4g-mobile/slow-4g-throttle-report.md)  
**Reproducible Prompt:** [prompts/vercel-launch-and-lighthouse.md](./prompts/vercel-launch-and-lighthouse.md)

---

Mobile-first Next.js 16 App Router Product Detail Page for **Nike Pegasus 43** (`HV7521-001`, `Black/White-Volt`, `$140.00`), backed by the **8 December 2026** 26-size inventory snapshot (`src/data/pegasus43Sizes.json`).

## 8 December 2026 Stock Summary (`26` Sizes · `815` Units)

| Stock Status | Size Count | Total Units | Notes |
|---|---|---|---|
| **In Stock** | `10` | `795` | `M 5.5 / W 7` through `M 12.5 / W 14` (peaks at `168` in `M 10.5 / W 12`) |
| **Low Stock** | `7` | `20` | `1–5` units left with orange badge + `"Only a few left: N remaining."` banner |
| **Sold Out** | `9` | `0` | Faded diagonal-strike tiles (`disabled`, non-selectable) |

## Side-by-Side Slow 4G Speed Benchmark (Vercel vs. Current Nike PDP)

Audited at `375 × 812` (`3×` DPR, Slow 4G + `4×` CPU) against [`speed-budget.json`](./speed-budget.json):  
Raw artifacts: [`lighthouse-slow4g.json`](./reports/slow-4g-mobile/lighthouse-slow4g.json) · [`lighthouse-nike-live.json`](./reports/slow-4g-mobile/lighthouse-nike-live.json)

| Category / Metric | Our Vercel App (`nike-pegasus-43-theta.vercel.app`) | Current Nike PDP (`nike.in` Pegasus 42) | Target / Budget |
|---|---|---|---|
| **Performance Score** | **98** | **59** | `>= 90` |
| **Accessibility / Best Practices / SEO** | **100 / 100 / 100** | **87 / 73 / 0** | `100` |
| **CLS / Size-Grid `y` Shift** | **0** / **`0.00 px`** | **0** load / **`+22–32 px`** across variants | `0` |
| **FCP / LCP** | **1.0 s** / **1.6 s** | **1.4 s** / **2.9 s** | Faster critical render |
| **TBT / TTI** | **160 ms** / **2.1 s** | **5,220 ms** / **22.4 s** | Responsive on Slow 4G |

## Mobile Screenshots (`375 × 812`)

| Loading Mode (`/?skeleton=1`) | Normal Mode (`/`) | Size Tapped (`M 3.5 / W 5`) | 26-Size Matrix |
|---|---|---|---|
| ![Loading Skeleton Mode](./reports/slow-4g-mobile/screenshots/01-semantic-skeleton-375x812.png) | ![Normal Live PDP](./reports/slow-4g-mobile/screenshots/02-live-pdp-default-375x812.png) | ![Tapped Low-Stock Size](./reports/slow-4g-mobile/screenshots/03-live-pdp-low-stock-selected-375x812.png) | ![26-Size Matrix](./reports/slow-4g-mobile/screenshots/04-size-grid-3col-375x812.png) |

## Automated Vercel Preview & PR Speed-Budget Gate

- Every `pull_request`, `push`, and Vercel **`deployment_status`** preview deploy runs [`.github/workflows/vercel-preview-speed-check.yml`](./.github/workflows/vercel-preview-speed-check.yml), which executes `npm test`, `npx lighthouse`, and [`scripts/check-speed-budget.mjs`](./scripts/check-speed-budget.mjs) so regressions over [`speed-budget.json`](./speed-budget.json) fail before going live.

```bash
npm install
npx tsc --noEmit
npm run lint
npm test
npm run test:budget
npm run build
```

- **`npm test`** runs [`tests/pdp-stock-and-budget.test.mjs`](./tests/pdp-stock-and-budget.test.mjs) via Node's built-in test runner (`node --test tests`) to verify all 26 size records, Lighthouse budget thresholds, Swoosh imagery assets, and touch target sizing.
- **`npm run test:budget`** runs [`scripts/check-speed-budget.mjs`](./scripts/check-speed-budget.mjs) against `speed-budget.json`.

## Reproducible Vercel Launch & Lighthouse Prompt

Full prompt also stored at [`prompts/vercel-launch-and-lighthouse.md`](./prompts/vercel-launch-and-lighthouse.md):

```text
Verify the live Vercel deployment for the Nike Pegasus 43 (375px Mobile PDP) at `<YOUR_VERCEL_URL>` (auto-deployed from `main`), refresh the Slow 4G mobile Lighthouse audit and UI screenshots to reflect the latest Swoosh imagery, 32px circular colorway swatch, and 8 December 2026 stock snapshot, verify repository tests and CI checks against `speed-budget.json`, and publish the live submission in `README.md`.

### 1. Stock State Verification (`src/data/pegasus43Sizes.json` & Live Page)
- Verify all `26` sizes (`M 3.5 / W 5` through `M 16 / W 17.5`) on the live Vercel URL match the 8 December 2026 stock snapshot (`10` `in_stock`, `7` `low_stock`, `9` `sold_out`, `815` total units).
- Confirm `in_stock` and `low_stock` buttons are interactive (`min(width, height) >= 44px`, low-stock orange dot indicator visible), and all `9` `sold_out` buttons render faded with diagonal strikes, `disabled === true`, and cannot be selected or added to bag.

### 2. Live Vercel Lighthouse Mobile Report (Slow 4G + 4x CPU)
Run a mobile Lighthouse audit directly against `<YOUR_VERCEL_URL>` using CLI (`npx lighthouse`) under Slow 4G mobile emulation (`375x812` @ `3x` DPR, `formFactor: mobile`, `throttlingMethod: simulate`, `rttMs: 150`, `throughputKbps: 1638.4`, `cpuSlowdownMultiplier: 4`):
- Save raw JSON to `reports/slow-4g-mobile/lighthouse-slow4g.json`.
- Validate against `speed-budget.json` (`performance_score_min: 90`, `size_grid_shift_px_max: 0`, `size_button_min_px: 44`), Accessibility score (`100`), CLS (`0`), FCP, LCP, TBT, Speed Index, and TTI using `npm run test:budget` (`scripts/check-speed-budget.mjs`).
- Measure `[data-testid="size-grid"]` vertical position (`y`) between `<YOUR_VERCEL_URL>/?skeleton=1` and `<YOUR_VERCEL_URL>/` at `375x812` and confirm `0px` vertical shift, `0` console errors, `0` failed requests, and `0px` horizontal overflow.
- Run the exact same Slow 4G Lighthouse audit and size-grid stability comparison against the current Nike Pegasus PDP on `nike.com` (or regional Nike storefront) and document both side by side in `reports/slow-4g-mobile/slow-4g-throttle-report.md`.

### 3. Capture Updated `375x812` Mobile Screenshots (Loading & Normal Modes)
Using browser emulation (`375x812`) against `<YOUR_VERCEL_URL>`, update the screenshots in `reports/slow-4g-mobile/screenshots/`:
1. `01-semantic-skeleton-375x812.png` — Loading mode (`<YOUR_VERCEL_URL>/?skeleton=1`), confirming icon-free `#F6F6F6` hero frame, locked typographic bars, `32px` circular colorway pulse placeholder, and all interactive controls disabled (`aria-busy="true"`).
2. `02-live-pdp-default-375x812.png` — Normal live mode (`<YOUR_VERCEL_URL>/`), showing the white-Swoosh studio shoe, title/price/rating block, compact circular `Colorway` swatch (`Black/White-Volt`), and top of `Select Size`.
3. `03-live-pdp-low-stock-selected-375x812.png` — Normal live mode with an available/low-stock size tapped (`M 3.5 / W 5`), showing active selected ring styling, `"Only a few left: 1 remaining."`, sticky `Add to Bag` bar ready, and adjacent sold-out size (`M 4.5 / W 6`) cleanly crossed out.
4. `04-size-grid-3col-375x812.png` — Unselected full 3-column `26`-size matrix showing all `10` `in_stock`, `7` `low_stock`, and `9` `sold_out` tiles.

### 4. CI Preview Gate, Report, README & Push
- Ensure `.github/workflows/vercel-preview-speed-check.yml` runs `npm test` and Lighthouse against every Vercel preview/production deployment and PR before changes go live, failing on `speed-budget.json` regressions.
- Update `reports/slow-4g-mobile/slow-4g-throttle-report.md` and `README.md` with the live Vercel URL right at the top, stock breakdown, Lighthouse metrics, side-by-side Nike benchmark, screenshots, and this reproducible prompt.
- Run `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run test:budget`, and `npm run build`, then commit and push to `origin/main`.
```
