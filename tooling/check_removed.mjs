import fs from "fs";
import path from "path";

const root = process.cwd();
const srcDir = path.join(root, "src");

const forbiddenFilePaths = [
  "src/components/home/PartnersMarquee.tsx",
  "src/components/home/HeroBrandCard.tsx",
  "src/components/3d/Hero3DLogo.tsx",
  "src/app/admissions/page.tsx",
];

const forbiddenPatterns = [
  { name: "PartnersMarquee", regex: /PartnersMarquee/g },
  { name: "HeroBrandCard", regex: /HeroBrandCard/g },
  { name: "marquee-rtl / animate-marquee", regex: /marquee-rtl|animate-marquee/g },
  { name: "animate-pulse", regex: /animate-pulse/g },
  { name: "testimonial placeholder string", regex: /\{\{testimonial\}\}/gi },
];

let failed = false;

for (const rel of forbiddenFilePaths) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    console.error(`[FAIL] Forbidden file still exists: ${rel}`);
    failed = true;
  }
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(ts|tsx|css|js|jsx|mdx?)$/.test(entry.name)) {
      const content = fs.readFileSync(full, "utf8");
      const rel = path.relative(root, full);
      for (const rule of forbiddenPatterns) {
        const matches = content.match(rule.regex);
        if (matches) {
          console.error(`[FAIL] Forbidden pattern "${rule.name}" found in ${rel}: ${matches.join(", ")}`);
          failed = true;
        }
      }
    }
  }
}

walk(srcDir);

if (failed) {
  console.error("\ncheck:removed FAILED. Remove prohibited files or patterns listed in DECISIONS.md.");
  process.exit(1);
}

console.log("[PASS] Zero banned Phase 1B patterns or deprecated files found in src/.");
