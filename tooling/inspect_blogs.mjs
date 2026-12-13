import fs from "fs";

const blogs = JSON.parse(fs.readFileSync("docs/audit/structured/blogs.json", "utf8"));
const b = blogs[0];
console.log("Sample blog meta:", b.slug, "|", b.title);
console.log("MetaLine:", b.metaLine);
console.log("Blocks sample:", JSON.stringify(b.blocks.slice(0, 12), null, 2));
console.log("All slugs & dates:", blogs.map((x) => ({
  slug: x.slug,
  title: x.title,
  cat: (x.metaLine.split("Learners Track Team")[0] || "").split(" · ").pop()?.trim() || x.metaLine.slice(-40),
})));
