import fs from "fs";
import path from "path";

const outDir = path.resolve("docs/audit/crawled");
fs.mkdirSync(outDir, { recursive: true });

function extractVisibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "\n")
    .replace(/<style[\s\S]*?<\/style>/gi, "\n")
    .replace(/<[^>]+>/g, " | ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .replace(/(\|\s*)+/g, " | ")
    .trim();
}

function extractMeta(html) {
  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i)
    || html.match(/<meta[^>]+content=["']([\s\S]*?)["'][^>]+name=["']description["']/i);
  return {
    title: titleMatch ? titleMatch[1].trim() : "",
    description: descMatch ? descMatch[1].trim() : "",
  };
}

async function fetchUrl(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "LearnersTrack-Audit/1.0" },
  });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res.text();
}

async function main() {
  const sitemapXml = await fetchUrl("https://www.learnerstrack.com/sitemap.xml");
  const urls = Array.from(sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
  console.log(`Found ${urls.length} URLs in sitemap.xml`);
  fs.writeFileSync(path.join(outDir, "sitemap-urls.json"), JSON.stringify(urls, null, 2));

  const targets = urls.filter(
    (u) =>
      u.includes("/advanced-diploma/") ||
      u.includes("/blog/") ||
      u.includes("/miu/") ||
      u.endsWith("/courses") ||
      u.endsWith("/miu") ||
      u.endsWith("/advanced-diploma") ||
      u.endsWith("/jobs") ||
      u.endsWith("/mentors") ||
      u.endsWith("/about") ||
      u.endsWith("/collaborations") ||
      u.endsWith("/privacy-policy") ||
      u.endsWith("/terms-and-conditions") ||
      u.endsWith("/refund-policy") ||
      u.endsWith("/locations")
  );

  const summary = [];
  for (let i = 0; i < targets.length; i += 6) {
    const batch = targets.slice(i, i + 6);
    await Promise.all(
      batch.map(async (url) => {
        try {
          const html = await fetchUrl(url);
          const meta = extractMeta(html);
          const text = extractVisibleText(html);
          const slug = new URL(url).pathname.replace(/^\//, "").replace(/\//g, "__") || "home";
          fs.writeFileSync(path.join(outDir, `${slug}.txt`), text);
          summary.push({ url, slug, title: meta.title, description: meta.description, len: text.length });
        } catch (err) {
          console.error(`Error fetching ${url}:`, err.message);
          summary.push({ url, error: err.message });
        }
      })
    );
  }

  fs.writeFileSync(path.join(outDir, "summary.json"), JSON.stringify(summary, null, 2));
  console.log(`Crawled ${summary.length} pages into ${outDir}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
