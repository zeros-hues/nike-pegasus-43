import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function getArgValue(prefix, fallback) {
  const match = process.argv.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : fallback;
}

const budgetPath = path.join(ROOT, "speed-budget.json");
const reportRel = getArgValue(
  "--report=",
  "reports/slow-4g-mobile/lighthouse-slow4g.json"
);
const reportPath = path.resolve(ROOT, reportRel);

if (!fs.existsSync(budgetPath)) {
  console.error(`Missing budget file: ${budgetPath}`);
  process.exit(1);
}
if (!fs.existsSync(reportPath)) {
  console.error(`Missing Lighthouse report: ${reportPath}`);
  process.exit(1);
}

const budget = JSON.parse(fs.readFileSync(budgetPath, "utf8"));
const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));

const perfScore = Math.round((report.categories?.performance?.score ?? 0) * 100);
const a11yScore = Math.round(
  (report.categories?.accessibility?.score ?? 0) * 100
);
const clsValue = report.audits?.["cumulative-layout-shift"]?.numericValue ?? 1;
const fcpMs = Math.round(
  report.audits?.["first-contentful-paint"]?.numericValue ?? 0
);
const lcpMs = Math.round(
  report.audits?.["largest-contentful-paint"]?.numericValue ?? 0
);
const tbtMs = Math.round(
  report.audits?.["total-blocking-time"]?.numericValue ?? 0
);

const failures = [];

if (perfScore < budget.performance_score_min) {
  failures.push(
    `Performance score ${perfScore} is below budget ${budget.performance_score_min}`
  );
}
if (clsValue > budget.size_grid_shift_px_max) {
  failures.push(
    `CLS ${clsValue} exceeds size_grid_shift_px_max (${budget.size_grid_shift_px_max})`
  );
}
if (a11yScore < 100) {
  failures.push(`Accessibility score ${a11yScore} is below 100`);
}

console.log(
  JSON.stringify(
    {
      url: report.finalDisplayedUrl,
      performance: perfScore,
      accessibility: a11yScore,
      cls: clsValue,
      fcpMs,
      lcpMs,
      tbtMs,
      budget,
      passed: failures.length === 0,
    },
    null,
    2
  )
);

if (failures.length > 0) {
  for (const err of failures) {
    console.error(`BUDGET FAILURE: ${err}`);
  }
  process.exit(1);
}
