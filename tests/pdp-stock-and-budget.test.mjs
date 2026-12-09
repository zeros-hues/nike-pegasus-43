import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function readJson(relativePath) {
  const fullPath = path.join(ROOT, relativePath);
  return JSON.parse(fs.readFileSync(fullPath, "utf8"));
}

test("8 December 2026 stock snapshot covers all 26 sizes cleanly", () => {
  const skus = readJson("src/data/pegasus43Sizes.json");

  assert.equal(skus.length, 26, "Expected 26 shoe sizes");

  const orders = skus.map((s) => s.display_order).sort((a, b) => a - b);
  assert.deepEqual(
    orders,
    Array.from({ length: 26 }, (_, i) => i + 1),
    "Expected contiguous display_order 1..26"
  );

  const uniqueSkus = new Set(skus.map((s) => s.sku));
  assert.equal(uniqueSkus.size, 26, "Expected 26 unique SKU IDs");

  const counts = { in_stock: 0, low_stock: 0, sold_out: 0 };
  let totalUnits = 0;

  for (const item of skus) {
    assert.equal(item.style_code, "HV7521-001");
    assert.equal(item.colorway, "Black/White-Volt");
    assert.equal(item.price, 140);
    assert.ok(item.size_label.startsWith("M "), `Unexpected label: ${item.size_label}`);

    counts[item.stock_status] += 1;
    totalUnits += item.stock_quantity;

    if (item.stock_status === "sold_out") {
      assert.equal(item.in_stock, false);
      assert.equal(item.stock_quantity, 0);
    } else if (item.stock_status === "low_stock") {
      assert.equal(item.in_stock, true);
      assert.ok(item.stock_quantity >= 1 && item.stock_quantity <= 5);
    } else {
      assert.equal(item.stock_status, "in_stock");
      assert.equal(item.in_stock, true);
      assert.ok(item.stock_quantity > 5);
    }
  }

  assert.deepEqual(counts, { in_stock: 10, low_stock: 7, sold_out: 9 });
  assert.equal(totalUnits, 815);
});

test("Lighthouse Slow 4G mobile audit satisfies speed-budget.json", () => {
  const budget = readJson("speed-budget.json");
  const report = readJson("reports/slow-4g-mobile/lighthouse-slow4g.json");

  assert.ok(
    report.finalDisplayedUrl.startsWith("https://nike-pegasus-43-theta.vercel.app"),
    `Expected live Vercel URL audit, got ${report.finalDisplayedUrl}`
  );

  const perfScore = Math.round((report.categories.performance.score ?? 0) * 100);
  const a11yScore = Math.round((report.categories.accessibility.score ?? 0) * 100);
  const cls = report.audits["cumulative-layout-shift"]?.numericValue ?? 1;

  assert.ok(
    perfScore >= budget.performance_score_min,
    `Performance score ${perfScore} < budget ${budget.performance_score_min}`
  );
  assert.equal(a11yScore, 100, `Accessibility score expected 100, got ${a11yScore}`);
  assert.equal(cls, 0, `CLS expected 0, got ${cls}`);
});

test("Nike Swoosh studio assets and 44px touch targets are configured", () => {
  const requiredImages = [
    "public/images/pegasus-43/black-white-volt-lateral.jpg",
    "public/images/pegasus-43/black-white-volt-medial.jpg",
    "public/images/pegasus-43/black-white-volt-top-down.jpg",
    "public/images/pegasus-43/black-white-volt-heel.jpg",
    "public/images/pegasus-43/05-outsole.jpg",
  ];

  for (const rel of requiredImages) {
    const fullPath = path.join(ROOT, rel);
    assert.ok(fs.existsSync(fullPath), `Missing image asset: ${rel}`);
    assert.ok(fs.statSync(fullPath).size > 50_000, `Unexpectedly small image: ${rel}`);
  }

  const colorwaySource = fs.readFileSync(
    path.join(ROOT, "src/components/pdp/ColorVariantSelector.tsx"),
    "utf8"
  );
  assert.ok(colorwaySource.includes("w-[32px] h-[32px]"), "Expected compact 32px swatch");
  assert.ok(colorwaySource.includes("before:-inset-[6px]"), "Expected 44px touch hit expansion");

  const sizeSource = fs.readFileSync(
    path.join(ROOT, "src/components/pdp/SizeSelector.tsx"),
    "utf8"
  );
  assert.ok(sizeSource.includes("h-[48px]"), "Expected 48px (> 44px budget) size buttons");
});

test("CI workflow, benchmark report, and reproducible prompt are present", () => {
  const workflow = fs.readFileSync(
    path.join(ROOT, ".github/workflows/vercel-preview-speed-check.yml"),
    "utf8"
  );
  assert.ok(workflow.includes("deployment_status"), "Expected Vercel preview trigger");
  assert.ok(workflow.includes("npm test"), "Expected npm test in CI");
  assert.ok(workflow.includes("check-speed-budget.mjs"), "Expected speed-budget gate");

  const promptDoc = fs.readFileSync(
    path.join(ROOT, "prompts/vercel-launch-and-lighthouse.md"),
    "utf8"
  );
  assert.ok(promptDoc.includes("lighthouse"), "Expected Lighthouse prompt instructions");

  const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  assert.ok(
    readme.includes("https://nike-pegasus-43-theta.vercel.app/"),
    "Expected live Vercel URL in README"
  );
  assert.ok(
    readme.includes("Reproducible Vercel Launch & Lighthouse Prompt"),
    "Expected prompt section in README"
  );

  const nikeBenchmark = readJson("reports/slow-4g-mobile/lighthouse-nike-live.json");
  assert.ok(nikeBenchmark.categories?.performance?.score !== undefined);
});
