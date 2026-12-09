# Nike Pegasus 43 — 375px Mobile PDP

**Live Vercel App:** [https://nike-pegasus-43-theta.vercel.app/](https://nike-pegasus-43-theta.vercel.app/)  
**Loading Skeleton Preview:** [https://nike-pegasus-43-theta.vercel.app/?skeleton=1](https://nike-pegasus-43-theta.vercel.app/?skeleton=1)  
**Slow 4G Mobile Report:** [reports/slow-4g-mobile/slow-4g-throttle-report.md](./reports/slow-4g-mobile/slow-4g-throttle-report.md)

---

Mobile-first Next.js 16 App Router Product Detail Page for **Nike Pegasus 43** (`HV7521-001`, `Black/White-Volt`, `$140.00`), backed by the **8 December 2026** 26-size inventory snapshot (`src/data/pegasus43Sizes.json`).

## 8 December 2026 Stock Summary (`26` Sizes · `815` Units)

| Stock Status | Size Count | Total Units | Notes |
|---|---|---|---|
| **In Stock** | `10` | `795` | `M 5.5 / W 7` through `M 12.5 / W 14` (peaks at `168` in `M 10.5 / W 12`) |
| **Low Stock** | `7` | `20` | `1–5` units left with orange badge + `"Only a few left: N remaining."` banner |
| **Sold Out** | `9` | `0` | Faded diagonal-strike tiles (`disabled`, non-selectable) |

## Lighthouse Mobile Speed Score (`Slow 4G` + `4×` CPU on Live Vercel)

Raw JSON: [`reports/slow-4g-mobile/lighthouse-slow4g.json`](./reports/slow-4g-mobile/lighthouse-slow4g.json) · Budget config: [`speed-budget.json`](./speed-budget.json)

| Category / Metric | Measured (`375 × 812` Mobile) | Target / Budget |
|---|---|---|
| **Performance** | **98** | `>= 90` |
| **Accessibility** | **100** | `100` |
| **Best Practices** | **100** | `100` |
| **SEO** | **100** | `100` |
| **CLS** | **0** (`0.00px` skeleton-to-live grid delta) | `0` |
| **FCP / LCP** | **1.0 s** / **1.6 s** | — |
| **TBT / TTI** | **160 ms** / **2.1 s** | — |

## Mobile Screenshots (`375 × 812`)

| Loading Mode (`/?skeleton=1`) | Normal Mode (`/`) | Size Tapped (`M 3.5 / W 5`) | 26-Size Matrix |
|---|---|---|---|
| ![Loading Skeleton Mode](./reports/slow-4g-mobile/screenshots/01-semantic-skeleton-375x812.png) | ![Normal Live PDP](./reports/slow-4g-mobile/screenshots/02-live-pdp-default-375x812.png) | ![Tapped Low-Stock Size](./reports/slow-4g-mobile/screenshots/03-live-pdp-low-stock-selected-375x812.png) | ![26-Size Matrix](./reports/slow-4g-mobile/screenshots/04-size-grid-3col-375x812.png) |

## Verification & Scripts

```bash
npm install
npx tsc --noEmit
npm run lint
npm test
npm run build
```

- **`npm test`** runs [`tests/pdp-stock-and-budget.test.mjs`](./tests/pdp-stock-and-budget.test.mjs) via Node's built-in test runner (`node --test tests`) to verify all 26 size records, Lighthouse budget thresholds, Swoosh imagery assets, and touch target sizing.
