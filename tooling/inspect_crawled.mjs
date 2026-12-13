import fs from "fs";
import path from "path";

const dir = "docs/audit/crawled";
const summary = JSON.parse(fs.readFileSync(path.join(dir, "summary.json"), "utf8"));

const diplomas = summary.filter((x) => x.slug && x.slug.startsWith("advanced-diploma__"));
console.log("=== ADVANCED DIPLOMAS (" + diplomas.length + ") ===");
for (const d of diplomas) {
  const txt = fs.readFileSync(path.join(dir, `${d.slug}.txt`), "utf8");
  // Trim standard nav/footer wrappers
  const start = txt.indexOf("Home | Advanced diplomas");
  const end = txt.indexOf(" | Learners | Track | Future-ready career training");
  const body = start >= 0 && end > start ? txt.slice(start, end) : txt.slice(0, 2500);
  console.log(`\n--- ${d.slug} ---`);
  console.log(body.slice(0, 1800));
}
