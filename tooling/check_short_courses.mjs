import fs from "fs";

const sc = JSON.parse(fs.readFileSync("docs/audit/structured/short-courses.json", "utf8"));
console.log("Short courses count:", sc.length);
for (const c of sc) {
  const toolsMatch = c.rawSample.match(/Tools covered\s+([^\n]+?)(?=What you|Prerequisites|Curriculum|$)/i)
    || c.rawSample.match(/Tools\s+([^\n]+)/i);
  console.log(`${c.slug} | desc: ${c.desc.slice(0, 100)}`);
}
