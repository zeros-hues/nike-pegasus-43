# Nike Pegasus 43 (`375px`) — Slow 4G & 4× CPU Throttle Test Report

**Product:** Nike Pegasus 43 (`HV7521-001`, Black/White-Volt)  
**Target Profile:** `web-platform-slow-4g-mobile` (`375 × 812` CSS px, `3×` DPR, `mobile: true`, Slow 4G + `4×` CPU slowdown)  
**Speed Budget (`speed-budget.json`):**
- `performance_score_min`: `90`
- `size_grid_shift_px_max`: `0`
- `size_button_min_px`: `44`

---

## 1. Lighthouse Mobile Audit (`simulated` Slow 4G + `4×` CPU)

Settings: `formFactor: mobile`, `throttlingMethod: simulate`, `rttMs: 150`, `throughputKbps: 1638.4`, `cpuSlowdownMultiplier: 4`, `screenEmulation: 375 × 812 @ 3x DPR`.  
Raw artifact: [`lighthouse-slow4g.json`](./lighthouse-slow4g.json)

| Category / Metric | Measured Value | Budget / Target | Result |
|---|---|---|---|
| **Performance Score** | **98** | `>= 90` | **PASS** |
| **Accessibility Score** | **100** | `100` | **PASS** |
| **Cumulative Layout Shift (CLS)** | **0** | `0` | **PASS** |
| **First Contentful Paint (FCP)** | **0.8 s** (`808 ms`) | — | **PASS** |
| **Largest Contentful Paint (LCP)** | **2.3 s** (`2324 ms`) | — | **PASS** |
| **Total Blocking Time (TBT)** | **90 ms** (`86.5 ms`) | — | **PASS** |
| **Speed Index** | **1.9 s** (`1926 ms`) | — | **PASS** |
| **Time to Interactive (TTI)** | **3.1 s** (`3061 ms`) | — | **PASS** |

---

## 2. Live Chrome CDP Throttled Trace (Real Slow 4G + `4×` CPU)

Settings: Headless Chrome `375 × 812` @ `3×` DPR, cache disabled, `Network.emulateNetworkConditions` (`latency: 562.5 ms`, `downloadThroughput: 1474.56 Kbps`, `uploadThroughput: 675 Kbps`), `Emulation.setCPUThrottlingRate(4)`.

### Size Grid Vertical Stability (`[data-testid="size-grid"]`)
| Lifecycle Stage | `top` (CSS px) | `height` (CSS px) | Shift vs. Initial |
|---|---|---|---|
| `DOMContentLoaded` | `676` | `510` | `0 px` |
| `fonts.ready` | `676` | `510` | `0 px` |
| `window.load` | `676` | `510` | `0 px` |
| `post-networkidle` | `676` | `510` | `0 px` |

- **Total Size-Grid Vertical Shift (`size_grid_shift_px_max`):** **`0 px`** (**PASS**)
- **Runtime Trace Timings:** `fcpMs: 1948 ms`, `lcpMs: 1960 ms`, `clsTotal: 0.00023` (`shifts: []`), `horizontalOverflowPx: 0`

### Watched Elements & Touch Target Verification
| Selector | Observed Count / Dimensions | Requirement | Result |
|---|---|---|---|
| `[data-testid="main-photo"]` | `375 × 375 px` (serves `w=1200` at `3×` DPR) | `1:1` reserved space, LCP element | **PASS** |
| `[data-testid="price"]` | `top: 514 px`, `height: 26 px` | Locked height above size grid | **PASS** |
| `[data-testid="size-grid"]` | Present (`height: 510 px`) | `0 px` vertical shift | **PASS** |
| `[data-testid="size-button"]` | `22` buttons; `min(width, height) = 48 px` | `>= 44 px` | **PASS** |
| `[data-testid="size-button-sold-out"]` | `4` buttons; `100%` `disabled === true`; `min(width, height) = 48 px` | `>= 44 px`, non-tappable, full size | **PASS** |

---

## 3. Skeleton-to-Live Alignment & Accessibility Verification (`375 × 812` Browser Check)

- **Skeleton (`/?skeleton=1`) vs. Live (`/`):** `[data-testid="size-grid"]` measured at identical `y = 660.10 px` (`height: 509.96 px`) across both views (`0 px` delta).
- **Disabled While Loading:** All `37 / 37` interactive buttons inside `PdpSkeleton` (`3` TopNav controls, `2` `US | EU` toggle buttons, `Size Guide`, `26` size tiles, `2` accordion headers, `Read All Reviews`, `Favourite`, `Add to Bag`) have `disabled === true` and `aria-disabled="true"` under `role="status"` + `aria-busy="true"`, while static section headings and chrome labels render immediately (`"Checking availability…"` shown in the `36px` status bar).
- **Interactive Stock States:**
  - Clicking disabled sold-out size `M 3.5 / W 5` triggers zero selection and zero status change.
  - Clicking low-stock size `M 4 / W 5.5` selects it (`aria-checked="true"`) and updates the `36px` status bar to `"Only a few left: 4 remaining."`.
- **Console / Network / Overflow:** `0` console errors, `0` failed requests, `0 px` horizontal overflow.

---

## 4. Visual Evidence (`./screenshots/`)

- [01-semantic-skeleton-375x812.png](./screenshots/01-semantic-skeleton-375x812.png) — Icon-free semantic proportional skeleton (`?skeleton=1`) with all buttons disabled
- [02-live-pdp-default-375x812.png](./screenshots/02-live-pdp-default-375x812.png) — Initial live `375 × 812` PDP view (`TopNav`, `1:1` hero, `ProductHeader`, sticky `SizeSelector` header)
- [03-live-pdp-low-stock-selected-375x812.png](./screenshots/03-live-pdp-low-stock-selected-375x812.png) — Disabled sold-out `M 3.5 / W 5` alongside selected low-stock `M 4 / W 5.5`
- [04-size-grid-3col-375x812.png](./screenshots/04-size-grid-3col-375x812.png) — Full 3-column dual-gender 26-size grid (`M 3.5 / W 5` – `M 16 / W 17.5`)
