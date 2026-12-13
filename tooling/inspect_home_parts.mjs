import fs from "fs";

const html = fs.readFileSync("docs/audit/orig-home.html", "utf8");
const homeText = html
  .replace(/<script[\s\S]*?<\/script>/gi, "")
  .replace(/<style[\s\S]*?<\/style>/gi, "")
  .replace(/<[^>]+>/g, " | ")
  .replace(/\s+/g, " ")
  .replace(/(\|\s*)+/g, " | ");

for (const marker of [
  "Leading practical training provider",
  "Why learners",
  "Smart learning vs",
  "Boost your job",
  "What every student",
  "Partners we work with",
  "Frequently asked",
]) {
  const idx = homeText.indexOf(marker);
  console.log(`\n=== ${marker} (idx=${idx}) ===`);
  if (idx > -1) console.log(homeText.slice(idx, idx + 1800));
}
