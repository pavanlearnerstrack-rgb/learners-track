import fs from "fs";

const diplomas = JSON.parse(fs.readFileSync("docs/audit/structured/diplomas.json", "utf8"));
console.log("Diplomas:", diplomas.map((d) => d.slug));
console.log(
  "Sample sections of",
  diplomas[0].slug,
  JSON.stringify(
    diplomas[0].sections.map((s, i) => ({
      i,
      h: s.headings.slice(0, 4),
      liCount: s.items.length,
    })),
    null,
    2
  )
);

const blogs = JSON.parse(fs.readFileSync("docs/audit/structured/blogs.json", "utf8"));
console.log("\nBlogs count:", blogs.length);
console.log("First 5 blogs:", blogs.slice(0, 5).map((b) => ({ slug: b.slug, title: b.title, metaLine: b.metaLine, blockCount: b.blocks.length })));

const miu = JSON.parse(fs.readFileSync("docs/audit/structured/miu.json", "utf8"));
console.log("\nMIU pages count:", miu.length);
console.log("MIU slugs:", miu.map((m) => m.slug));
