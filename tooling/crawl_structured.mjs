import fs from "fs";
import path from "path";

const outDir = path.resolve("docs/audit/structured");
fs.mkdirSync(outDir, { recursive: true });

function cleanText(s) {
  return s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\u2014|\u2013/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function fetchHtml(url) {
  const res = await fetch(url, { headers: { "User-Agent": "LearnersTrack-Audit/1.0" } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res.text();
}

function getMainHtml(html) {
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i);
  if (mainMatch) return mainMatch[0];
  const bodyMatch = html.match(/<body[\s\S]*?<\/body>/i);
  return bodyMatch ? bodyMatch[0] : html;
}

function extractTags(fragment, tagRegex) {
  return Array.from(fragment.matchAll(tagRegex)).map((m) => cleanText(m[1])).filter(Boolean);
}

async function main() {
  const urls = JSON.parse(fs.readFileSync("docs/audit/crawled/sitemap-urls.json", "utf8"));

  // 1. Crawl 13 Advanced Diplomas structured
  const diplomaUrls = urls.filter((u) => u.includes("/advanced-diploma/"));
  const diplomas = [];
  for (const url of diplomaUrls) {
    const html = await fetchHtml(url);
    const slug = url.split("/").pop();
    const mainHtml = getMainHtml(html);
    const title = cleanText((mainHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || ["", slug])[1]);
    // Split by sections
    const parts = mainHtml.split(/<section/gi);
    const parsedSections = parts.map((p) => ({
      headings: extractTags(p, /<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi),
      paragraphs: extractTags(p, /<p[^>]*>([\s\S]*?)<\/p>/gi),
      items: extractTags(p, /<li[^>]*>([\s\S]*?)<\/li>/gi),
      rawText: cleanText(p),
    }));
    diplomas.push({ slug, url, title, sections: parsedSections });
  }
  fs.writeFileSync(path.join(outDir, "diplomas.json"), JSON.stringify(diplomas, null, 2));
  console.log(`Extracted ${diplomas.length} diplomas`);

  // 2. Crawl 31 Blog posts structured
  const blogUrls = urls.filter((u) => u.includes("/blog/"));
  const blogs = [];
  for (let i = 0; i < blogUrls.length; i += 8) {
    const batch = blogUrls.slice(i, i + 8);
    await Promise.all(
      batch.map(async (url) => {
        const html = await fetchHtml(url);
        const slug = url.split("/").pop();
        const mainHtml = getMainHtml(html);
        const articleMatch = mainHtml.match(/<article[\s\S]*?<\/article>/i);
        const target = articleMatch ? articleMatch[0] : mainHtml;
        const h1 = cleanText((target.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || ["", slug])[1]);
        const metaDesc = cleanText(
          (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i) || ["", ""])[1]
        );
        // Extract blocks inside article in order: h2, h3, p, ul>li
        const blocks = [];
        const blockRegex = /<(h2|h3|p|ul)[^>]*>([\s\S]*?)<\/\1>/gi;
        for (const m of target.matchAll(blockRegex)) {
          const tag = m[1].toLowerCase();
          if (tag === "ul") {
            const lis = extractTags(m[2], /<li[^>]*>([\s\S]*?)<\/li>/gi);
            if (lis.length) blocks.push({ type: "list", items: lis });
          } else {
            const text = cleanText(m[2]);
            if (text && !text.includes("Book a free demo") && !text.includes("Your details stay with Learners Track")) {
              blocks.push({ type: tag, text });
            }
          }
        }
        const metaLine = extractTags(target, /<p[^>]*>([\s\S]*?)<\/p>/gi)[0] || "";
        blogs.push({ slug, url, title: h1, metaDesc, metaLine, blocks });
      })
    );
  }
  fs.writeFileSync(path.join(outDir, "blogs.json"), JSON.stringify(blogs, null, 2));
  console.log(`Extracted ${blogs.length} blogs`);

  // 3. Crawl 22 short courses tools & descriptions to verify parity
  const courseUrls = urls.filter((u) => u.includes("/courses/"));
  const shortCourses = [];
  for (let i = 0; i < courseUrls.length; i += 8) {
    const batch = courseUrls.slice(i, i + 8);
    await Promise.all(
      batch.map(async (url) => {
        const html = await fetchHtml(url);
        const slug = url.split("/").pop();
        const mainHtml = getMainHtml(html);
        const h1 = cleanText((mainHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || ["", slug])[1]);
        const desc = cleanText(
          (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i) || ["", ""])[1]
        );
        const raw = cleanText(mainHtml);
        shortCourses.push({ slug, url, title: h1, desc, rawSample: raw.slice(0, 2200) });
      })
    );
  }
  fs.writeFileSync(path.join(outDir, "short-courses.json"), JSON.stringify(shortCourses, null, 2));
  console.log(`Extracted ${shortCourses.length} short courses`);

  // 4. Crawl 12 MIU B.Voc pages
  const miuUrls = urls.filter((u) => u.includes("/miu/"));
  const miuList = [];
  for (const url of miuUrls) {
    const html = await fetchHtml(url);
    const slug = url.split("/").pop();
    const mainHtml = getMainHtml(html);
    const h1 = cleanText((mainHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || ["", slug])[1]);
    const parts = mainHtml.split(/<section/gi).map((p) => ({
      headings: extractTags(p, /<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi),
      paragraphs: extractTags(p, /<p[^>]*>([\s\S]*?)<\/p>/gi),
      items: extractTags(p, /<li[^>]*>([\s\S]*?)<\/li>/gi),
      rawText: cleanText(p),
    }));
    miuList.push({ slug, url, title: h1, sections: parts });
  }
  fs.writeFileSync(path.join(outDir, "miu.json"), JSON.stringify(miuList, null, 2));
  console.log(`Extracted ${miuList.length} MIU B.Voc pages`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
