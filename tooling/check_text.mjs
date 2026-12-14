import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 3015;
const BASE = `http://127.0.0.1:${PORT}`;
const REPORT_ONLY = process.argv.includes("--report-only") || process.argv.includes("--baseline");
const SAMPLE_ONLY = process.argv.includes("--sample");

const BUDGETS = {
  "/": 600,
  "/courses": 300,
  "/plans": 250,
  "/miu": 350,
  "/bvoc": 300,
  "/advanced-diploma": 300,
  "/jobs": 250,
  "/blog": 250,
  detail: 450,
  other: 350,
};

function getBudget(route) {
  if (route === "/") return BUDGETS["/"];
  if (route in BUDGETS) return BUDGETS[route];
  if (
    route.startsWith("/courses/") ||
    route.startsWith("/advanced-diploma/") ||
    route.startsWith("/miu/")
  ) {
    return BUDGETS.detail;
  }
  if (route.startsWith("/blog/")) return null; // Blog articles are exempt from the short word budget
  if (route.startsWith("/privacy-policy") || route.startsWith("/terms-and-conditions") || route.startsWith("/refund-policy")) {
    return 400; // Collapsible legal pages + In short summary
  }
  return BUDGETS.other;
}

async function waitForServer(url) {
  for (let i = 0; i < 45; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Server did not start in time");
}

async function getRoutesFromSitemap() {
  const res = await fetch(`${BASE}/sitemap.xml`);
  const xml = await res.text();
  const matches = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g));
  const routes = matches.map((m) => {
    const u = new URL(m[1]);
    return u.pathname || "/";
  });
  return Array.from(new Set(routes));
}

async function auditPage(page, route, width) {
  await page.goto(`${BASE}${route}`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(120);

  return page.evaluate((currentRoute) => {
    const main = document.querySelector("main") || document.body;

    function isVisible(el) {
      if (!el) return false;
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || parseFloat(style.opacity) === 0) {
        return false;
      }
      if (el.closest("header, footer, nav, [aria-hidden='true']")) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    }

    // Collect visible text nodes inside main (excluding header/footer/nav/sr-only)
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest("header, footer, nav, script, style, svg, .sr-only, [data-program-name]")) return NodeFilter.FILTER_REJECT;
        if (!isVisible(parent)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    let allWords = [];
    let node;
    while ((node = walker.nextNode())) {
      const words = node.nodeValue.trim().split(/\s+/).filter(Boolean);
      allWords.push(...words);
    }

    // Section prose (>40 words in p tags per section)
    const sectionsOver40 = [];
    document.querySelectorAll("main section").forEach((sec, idx) => {
      if (!isVisible(sec)) return;
      const pText = Array.from(sec.querySelectorAll("p"))
        .filter((p) => isVisible(p))
        .map((p) => p.innerText.trim())
        .join(" ");
      const count = pText ? pText.split(/\s+/).filter(Boolean).length : 0;
      if (count > 40) {
        const heading = sec.querySelector("h1, h2, h3")?.textContent?.trim() || `Section ${idx + 1}`;
        sectionsOver40.push({ heading: heading.slice(0, 50), proseWords: count });
      }
    });

    // Paragraphs > 3 lines
    const paragraphsOver3Lines = [];
    document.querySelectorAll("main p").forEach((p) => {
      if (!isVisible(p)) return;
      const style = window.getComputedStyle(p);
      let lh = parseFloat(style.lineHeight);
      if (Number.isNaN(lh)) {
        lh = parseFloat(style.fontSize) * 1.5;
      }
      const lines = p.getBoundingClientRect().height / lh;
      if (lines > 3.45) {
        paragraphsOver3Lines.push({
          lines: Math.round(lines * 10) / 10,
          snippet: p.innerText.trim().slice(0, 60),
        });
      }
    });

    // Duplicate visible text blocks (>= 32 chars) in main
    const blockCounts = new Map();
    document.querySelectorAll("main p, main h2, main h3, main li").forEach((el) => {
      if (!isVisible(el)) return;
      const txt = el.innerText.trim().replace(/\s+/g, " ");
      if (txt.length < 32) return;
      blockCounts.set(txt, (blockCounts.get(txt) || 0) + 1);
    });
    const duplicatedBlocks = [];
    for (const [txt, count] of blockCounts.entries()) {
      if (count > 1) {
        duplicatedBlocks.push({ count, snippet: txt.slice(0, 60) });
      }
    }

    // Buttons > 3 words (exclude accordion triggers and comboboxes displaying program names)
    const longButtons = [];
    document.querySelectorAll("main button:not([data-slot='accordion-trigger']):not([role='combobox']):not([role='tab']), main a[class*='btn-']").forEach((btn) => {
      if (!isVisible(btn)) return;
      const txt = btn.innerText.trim().replace(/\s+/g, " ");
      if (!txt) return;
      const wc = txt.split(/\s+/).filter(Boolean).length;
      if (wc > 3) {
        longButtons.push({ words: wc, label: txt.slice(0, 50) });
      }
    });

    return {
      route: currentRoute,
      visibleWords: allWords.length,
      sectionsOver40,
      paragraphsOver3Lines,
      duplicatedBlocks,
      longButtons,
    };
  }, route);
}

async function main() {
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    cwd: path.resolve("."),
    stdio: "pipe",
  });

  try {
    await waitForServer(`${BASE}/`);
    let routes = await getRoutesFromSitemap();
    if (SAMPLE_ONLY) {
      routes = routes.filter(
        (r) =>
          !r.startsWith("/blog/") &&
          !r.startsWith("/locations/hyderabad/") &&
          (!r.startsWith("/courses/") || r === "/courses/full-stack-web-development") &&
          (!r.startsWith("/advanced-diploma/") || r === "/advanced-diploma/advanced-diploma-data-analytics") &&
          (!r.startsWith("/miu/") || r === "/miu/medical-imaging-technology") &&
          (!r.startsWith("/locations/") || r === "/locations/hyderabad")
      );
    }

    const browser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true,
      args: ["--no-sandbox", "--disable-gpu-sandbox"],
    });

    const results = [];
    const failures = [];

    try {
      for (const vp of [
        { name: "1440", width: 1440, height: 900 },
        { name: "390", width: 390, height: 844 },
      ]) {
        const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        const page = await ctx.newPage();

        for (const route of routes) {
          const audit = await auditPage(page, route, vp.width);
          const budget = getBudget(route);
          const overBudget = budget !== null && audit.visibleWords > budget;
          const entry = { viewport: vp.name, budget, overBudget, ...audit };
          results.push(entry);

          if (
            overBudget ||
            audit.sectionsOver40.length > 0 ||
            audit.paragraphsOver3Lines.length > 0 ||
            audit.duplicatedBlocks.length > 0 ||
            audit.longButtons.length > 0
          ) {
            failures.push(entry);
          }
        }
        await ctx.close();
      }
    } finally {
      await browser.close();
    }

    const outJson = {
      generatedAt: new Date().toISOString(),
      totalChecks: results.length,
      totalRoutes: routes.length,
      flaggedChecks: failures.length,
      results,
    };

    fs.mkdirSync(path.resolve("docs", "audit"), { recursive: true });
    fs.writeFileSync(path.resolve("docs", "audit", "text-audit-latest.json"), JSON.stringify(outJson, null, 2));

    if (process.argv.includes("--baseline")) {
      const desktop = results.filter((r) => r.viewport === "1440");
      const lines = [
        "# TEXT_AUDIT.md — Route Word Count & Scannability Audit",
        "",
        `Generated: ${new Date().toISOString()}`,
        `Routes crawled: ${routes.length} (at 1440px and 390px)`,
        "",
        "## Baseline vs Target Budgets (1440px)",
        "",
        "| Route | Baseline Words | Target Budget | Sections >40w Prose | Paragraphs >3 Lines | Duplicated Blocks | Buttons >3w |",
        "|---|---:|---:|---:|---:|---:|---:|",
      ];

      for (const r of desktop) {
        lines.push(
          `| \`${r.route}\` | ${r.visibleWords} | ${r.budget ?? "Exempt (Article)"} | ${r.sectionsOver40.length} | ${r.paragraphsOver3Lines.length} | ${r.duplicatedBlocks.length} | ${r.longButtons.length} |`
        );
      }

      fs.writeFileSync(path.resolve("TEXT_AUDIT.md"), lines.join("\n"));
      console.log(`Wrote TEXT_AUDIT.md with ${desktop.length} routes.`);
    }

    console.log(
      JSON.stringify(
        {
          totalRoutes: routes.length,
          totalChecks: results.length,
          flaggedChecks: failures.length,
          sampleViolations: failures.slice(0, 10).map((f) => ({
            route: f.route,
            viewport: f.viewport,
            words: f.visibleWords,
            budget: f.budget,
            sec40: f.sectionsOver40.length,
            p3: f.paragraphsOver3Lines.length,
            dup: f.duplicatedBlocks.length,
            btn: f.longButtons.length,
          })),
        },
        null,
        2
      )
    );

    if (!REPORT_ONLY && failures.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
