import fs from "fs";

const miu = JSON.parse(fs.readFileSync("docs/audit/structured/miu.json", "utf8"));
console.log("MIU summary:");
for (const m of miu) {
  const eligSec = m.sections.find((s) => s.rawText.includes("Eligibility"));
  const rolesSec = m.sections.find((s) => s.rawText.includes("Job roles you can apply for"));
  console.log(m.slug, "| title:", m.title, "| headings:", m.sections.flatMap((s) => s.headings).slice(0, 6));
}

const homeHtml = fs.readFileSync("docs/audit/orig-home.html", "utf8");
const faqStart = homeHtml.indexOf("Questions, answered");
const faqEnd = homeHtml.indexOf("Ready to transform your future");
const faqSlice = homeHtml.slice(faqStart, faqEnd);
console.log("\nHome FAQ raw slice len:", faqSlice.length);
const qs = Array.from(faqSlice.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>|<button[^>]*>([\s\S]*?)<\/button>|<h3[^>]*>([\s\S]*?)<\/h3>/gi)).map(m => (m[1]||m[2]||m[3]).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
console.log("Home FAQ headings:", qs);
