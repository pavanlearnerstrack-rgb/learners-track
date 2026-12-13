import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 3011;
const BASE = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.resolve("docs", "audit");

async function waitForServer(url) {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error("Server did not start in time");
}

function lum(r, g, b) {
  const f = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrastRatio(c1, c2) {
  const l1 = lum(...c1);
  const l2 = lum(...c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function parseRgba(str) {
  const m = str?.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!m) return null;
  const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
  const a = m[4] !== undefined ? Number(m[4]) : 1;
  return [r, g, b, a];
}

function compositeOver(fgRgba, bgRgb) {
  const a = fgRgba[3];
  return [
    Math.round(fgRgba[0] * a + bgRgb[0] * (1 - a)),
    Math.round(fgRgba[1] * a + bgRgb[1] * (1 - a)),
    Math.round(fgRgba[2] * a + bgRgb[2] * (1 - a)),
  ];
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    cwd: path.resolve("."),
    stdio: "pipe",
  });

  try {
    await waitForServer(`${BASE}/`);

    const browser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true,
      args: ["--no-sandbox", "--disable-gpu-sandbox"],
    });

    const report = {
      overflowChecks: [],
      canvasChecks: [],
      tapTargetAudit390: [],
      contrastAudit: [],
      linkAudit: { totalLinksChecked: 0, failures: [] },
      noWebglPosterLoaded: false,
      reducedMotionChecked: false,
      consoleErrors: [],
    };

    try {
      // 1. Desktop & Tablet & Mobile standard screenshots
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx.newPage();
      page.on("pageerror", (e) => report.consoleErrors.push(`pageerror: ${e.message}`));

      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      await page.waitForTimeout(800);
      await page.screenshot({ path: path.join(OUT_DIR, "home-1440-top.png") });
      const topCanvases = await page.evaluate(() => document.querySelectorAll("canvas").length);
      report.canvasChecks.push({ position: "home-top", canvases: topCanvases });

      // Contrast & internal link audit on home
      const homeLinks = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]"))
          .map((a) => a.getAttribute("href"))
          .filter((h) => h && h.startsWith("/") && !h.startsWith("//"))
      );
      const uniqueLinks = Array.from(new Set(homeLinks));
      for (const href of uniqueLinks) {
        const clean = href.split("#")[0];
        const res = await fetch(`${BASE}${clean}`);
        report.linkAudit.totalLinksChecked++;
        if (res.status !== 200) {
          report.linkAudit.failures.push({ href, status: res.status });
        }
      }

      // Contrast spot check on glass cards / hero / buttons
      const contrastSamples = await page.evaluate(() => {
        const els = [
          document.querySelector("h1"),
          document.querySelector(".btn-electric"),
          document.querySelector(".btn-glass"),
          document.querySelector(".glass-card p"),
        ].filter(Boolean);
        return els.map((el) => {
          const cs = getComputedStyle(el);
          return {
            tag: el.tagName + "." + String(el.className).slice(0, 30),
            color: cs.color,
            bg: cs.backgroundColor,
          };
        });
      });
      for (const s of contrastSamples) {
        const fg = parseRgba(s.color);
        const bg = parseRgba(s.bg);
        const effectiveBg = bg ? compositeOver(bg, [4, 8, 22]) : [4, 8, 22];
        if (fg) {
          report.contrastAudit.push({
            element: s.tag,
            fg: fg.slice(0, 3),
            effectiveBg,
            ratio: +contrastRatio(fg.slice(0, 3), effectiveBg).toFixed(2),
          });
        }
      }

      // Scroll to middle (3D track showcase / MIU) and bottom (footer)
      const docHeight = await page.evaluate(() => document.body.scrollHeight);
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(docHeight * 0.25));
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(OUT_DIR, "home-1440-mid.png") });
      const midCanvases = await page.evaluate(() => document.querySelectorAll("canvas").length);
      report.canvasChecks.push({ position: "home-mid", canvases: midCanvases });

      await page.evaluate((y) => window.scrollTo(0, y), Math.round(docHeight - 950));
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(OUT_DIR, "home-1440-bottom.png") });

      // Inner pages screenshots at 1440, 768, 390
      const routes = [
        { route: "/miu", name: "miu" },
        { route: "/bvoc", name: "bvoc" },
        { route: "/advanced-diploma", name: "advanced-diploma" },
        { route: "/courses", name: "courses" },
        { route: "/courses/full-stack-web-development", name: "course-fullstack" },
        { route: "/advanced-diploma/advanced-diploma-data-analytics", name: "diploma-analytics" },
        { route: "/miu/medical-imaging-technology", name: "bvoc-mit" },
        { route: "/book-demo", name: "book-demo" },
        { route: "/plans", name: "plans" },
      ];

      for (const r of routes) {
        await page.setViewportSize({ width: 1440, height: 900 });
        await page.goto(`${BASE}${r.route}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(450);
        await page.screenshot({ path: path.join(OUT_DIR, `${r.name}-1440.png`) });
      }

      // Tablet 768px key shots + overflow check
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT_DIR, "home-768-top.png") });
      await page.goto(`${BASE}/courses/full-stack-web-development`, { waitUntil: "networkidle" });
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(OUT_DIR, "course-fullstack-768.png") });

      // Mobile 390px shots + tap target audit
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT_DIR, "home-390-top.png") });
      const mobH = await page.evaluate(() => document.body.scrollHeight);
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(mobH * 0.45));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(OUT_DIR, "home-390-mid.png") });
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(mobH - 850));
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(OUT_DIR, "home-390-bottom.png") });

      // Tap target audit on 390px home header & interactive buttons
      const smallTargets = await page.evaluate(() => {
        const items = Array.from(document.querySelectorAll("header a, header button, main a, main button"));
        return items
          .map((el) => {
            const r = el.getBoundingClientRect();
            return {
              text: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 32),
              w: Math.round(r.width),
              h: Math.round(r.height),
            };
          })
          .filter((t) => t.w > 0 && t.h > 0 && t.h < 40);
      });
      report.tapTargetAudit390 = smallTargets.slice(0, 15);

      for (const r of routes) {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto(`${BASE}${r.route}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(OUT_DIR, `${r.name}-390.png`) });
      }

      // Overflow audit across 320, 390, 768, 1440
      const overflowRoutes = ["/", ...routes.map((x) => x.route), "/blog", "/locations", "/jobs", "/contact"];
      for (const width of [320, 390, 768, 1440]) {
        await page.setViewportSize({ width, height: 844 });
        for (const rt of overflowRoutes) {
          await page.goto(`${BASE}${rt}`, { waitUntil: "domcontentloaded" });
          await page.waitForTimeout(150);
          const sw = await page.evaluate(() => document.scrollingElement.scrollWidth);
          if (sw > width) {
            report.overflowChecks.push({ width, route: rt, scrollWidth: sw });
          }
        }
      }

      // 2. Reduced motion state
      const rmCtx = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion: "reduce",
      });
      const rmPage = await rmCtx.newPage();
      await rmPage.goto(`${BASE}/`, { waitUntil: "networkidle" });
      await rmPage.waitForTimeout(500);
      await rmPage.screenshot({ path: path.join(OUT_DIR, "home-1440-reduced-motion.png") });
      report.reducedMotionChecked = true;
      await rmCtx.close();

      await ctx.close();
    } finally {
      await browser.close();
    }

    // 3. No-WebGL fallback verification (--disable-webgl)
    const noWebglBrowser = await chromium.launch({
      executablePath: CHROME_PATH,
      headless: true,
      args: ["--no-sandbox", "--disable-webgl", "--disable-webgl2", "--disable-3d-apis"],
    });
    try {
      const nwCtx = await noWebglBrowser.newContext({ viewport: { width: 1440, height: 900 } });
      const nwPage = await nwCtx.newPage();
      await nwPage.goto(`${BASE}/`, { waitUntil: "networkidle" });
      await nwPage.waitForTimeout(600);
      await nwPage.screenshot({ path: path.join(OUT_DIR, "home-1440-nowebgl.png") });
      const posterOk = await nwPage.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("img"));
        const poster = imgs.find((i) => i.src.includes("hero-globe-poster.webp"));
        const canvasCount = document.querySelectorAll("canvas").length;
        return {
          posterFound: Boolean(poster),
          naturalWidth: poster?.naturalWidth || 0,
          canvasCount,
        };
      });
      report.noWebglPosterLoaded = posterOk;
      await nwCtx.close();
    } finally {
      await noWebglBrowser.close();
    }

    fs.writeFileSync(path.join(OUT_DIR, "qa-phase1b-report.json"), JSON.stringify(report, null, 2));
    console.log("QA PHASE 1B REPORT:\n", JSON.stringify(report, null, 2));
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
