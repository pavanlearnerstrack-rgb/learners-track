import fs from "fs";

const miu = JSON.parse(fs.readFileSync("docs/audit/structured/miu.json", "utf8"));
for (const m of miu) {
  const glance = m.sections.find((s) => s.rawText.includes("Eligibility"));
  const syl = m.sections.find((s) => s.headings.some((h) => h.includes("Syllabus")));
  console.log(`\n=== ${m.slug} ===`);
  if (glance) {
    const idx = glance.rawText.indexOf("Eligibility");
    console.log("Elig:", glance.rawText.slice(idx, idx + 250));
  }
  if (syl) {
    console.log("Has syllabus:", syl.headings.slice(0, 6), "| items sample:", syl.items.slice(0, 8));
  }
}
