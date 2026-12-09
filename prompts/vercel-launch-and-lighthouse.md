# Vercel Launch, Lighthouse & Speed-Budget Verification Prompt

Use this exact prompt (with `<YOUR_VERCEL_URL>` set to your deployed Vercel URL, e.g. `https://nike-pegasus-43-theta.vercel.app/`) to reproduce the launch checks, Slow 4G Lighthouse audit, size-grid shift check, screenshots, and README documentation:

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
- Run the exact same Slow 4G Lighthouse audit and size-grid stability comparison against the current Nike Pegasus PDP on `nike.com` (if publicly reachable without anti-bot challenge) and document both side by side in `reports/slow-4g-mobile/slow-4g-throttle-report.md`.

### 3. Capture Updated `375x812` Mobile Screenshots (Loading & Normal Modes)
Using browser emulation (`375x812`) against `<YOUR_VERCEL_URL>`, update the screenshots in `reports/slow-4g-mobile/screenshots/`:
1. `01-semantic-skeleton-375x812.png` — Loading mode (`<YOUR_VERCEL_URL>/?skeleton=1`), confirming icon-free `#F6F6F6` hero frame, locked typographic bars, `32px` circular colorway pulse placeholder, and all interactive controls disabled (`aria-busy="true"`).
2. `02-live-pdp-default-375x812.png` — Normal live mode (`<YOUR_VERCEL_URL>/`), showing the white-Swoosh studio shoe, title/price/rating block, compact circular `Colorway` swatch (`Black/White-Volt`), and top of `Select Size`.
3. `03-live-pdp-low-stock-selected-375x812.png` — Normal live mode with an available/low-stock size tapped (`M 3.5 / W 5`), showing active selected ring styling, `"Only a few left: 1 remaining."`, sticky `Add to Bag` bar ready, and adjacent sold-out size (`M 4.5 / W 6`) cleanly crossed out.
4. `04-size-grid-3col-375x812.png` — Unselected full 3-column `26`-size matrix showing all `10` `in_stock`, `7` `low_stock`, and `9` `sold_out` tiles.

### 4. CI Preview Gate, Report, README & Push
- Ensure `.github/workflows/vercel-preview-speed-check.yml` runs `npm test` and Lighthouse against every Vercel preview/production deployment and PR before changes go live, failing on `speed-budget.json` regressions.
- Update `reports/slow-4g-mobile/slow-4g-throttle-report.md` and `README.md` with the live Vercel URL right at the top, stock breakdown, Lighthouse metrics, side-by-side Nike.com benchmark, screenshots, and this reproducible prompt.
- Run `npx tsc --noEmit`, `npm run lint`, `npm test`, `npm run test:budget`, and `npm run build`, then commit and push to `origin/main`.
```
