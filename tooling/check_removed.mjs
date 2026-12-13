import fs from "fs";
import path from "path";

const root = process.cwd();
const srcDir = path.join(root, "src");
const pkgPath = path.join(root, "package.json");

const forbiddenFilePaths = [
  "src/components/home/PartnersMarquee.tsx",
  "src/components/home/HeroBrandCard.tsx",
  "src/components/3d/Hero3DLogo.tsx",
  "src/app/admissions/page.tsx",
];

const forbiddenDeps = [
  "three",
  "@types/three",
  "@react-three/fiber",
  "@react-three/drei",
  "gsap",
  "lenis",
  "framer-motion",
];

const forbiddenPatterns = [
  { name: "PartnersMarquee", regex: /PartnersMarquee/g },
  { name: "HeroBrandCard", regex: /HeroBrandCard/g },
  { name: "marquee-rtl / animate-marquee", regex: /marquee-rtl|animate-marquee/g },
  { name: "IntersectionObserver", regex: /IntersectionObserver/g },
  { name: "useScroll / whileInView", regex: /\b(useScroll|whileInView)\b/g },
  { name: "gsap / lenis / three imports", regex: /from\s+['"](gsap|lenis|three|@react-three\/[^'"]+|framer-motion)['"]/g },
  { name: "animate-pulse", regex: /animate-pulse/g },
  { name: "testimonial identifier", regex: /\btestimonials?\b/gi },
];

let failed = false;

for (const rel of forbiddenFilePaths) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    console.error(`[FAIL] Forbidden file still exists: ${rel}`);
    failed = true;
  }
}

const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const allDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
for (const dep of forbiddenDeps) {
  if (allDeps[dep]) {
    console.error(`[FAIL] Forbidden dependency in package.json: ${dep}`);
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
  console.error("\ncheck:removed FAILED. Remove prohibited files, deps, or patterns listed in REMOVED.md.");
  process.exit(1);
}

console.log("[PASS] Zero REMOVED files, dependencies, or patterns found in src/ or package.json.");
