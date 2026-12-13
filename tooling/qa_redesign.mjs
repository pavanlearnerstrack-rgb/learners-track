import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 3012;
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
      linkAudit: { totalLinksChecked: 0, failures: [] },
      widgetChecks: {},
      routeParamChecks: {},
      rupeeRendered: false,
      consoleErrors: [],
    };

    try {
      // 1. Desktop 1440px checks + screenshots
      const ctx1440 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      const page = await ctx1440.newPage();
      page.on("pageerror", (e) => report.consoleErrors.push(`pageerror: ${e.message}`));
      page.on("console", (msg) => {
        if (msg.type() === "error") report.consoleErrors.push(`console.error: ${msg.text()}`);
      });

      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(OUT_DIR, "redesign-home-1440-top.png") });

      report.statsBandZeroCheck = await page.evaluate(() => {
        const sec = document.querySelector('section[aria-label="Verified Learner Outcomes"]');
        const txt = sec?.textContent || "";
        return {
          hasZeroBug: /0\.0\/5|\b0\+|\b0%|\b0 Year/i.test(txt),
          hasExpectedStats: txt.includes("4.9/5") && txt.includes("200+") && txt.includes("85%") && txt.includes("1 Year"),
        };
      });

      // Verify Programs mega menu contains ONLY short programs (no MIU/Diploma/B.Voc)
      await page.getByRole("button", { name: /^Programs$/i }).click();
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(OUT_DIR, "redesign-programs-megamenu-1440.png") });
      report.programsMegaMenu = await page.evaluate(() => {
        const menu = document.querySelector('[role="region"][aria-label="Short Technical Programs menu"]');
        if (!menu) return { open: false };
        const txt = menu.textContent || "";
        return {
          open: true,
          hasShortPrograms: txt.includes("Full Stack Web Development") && txt.includes("Data Science"),
          hasDiplomaText: /Advanced Diploma|B\.Voc|MIU Partnership/i.test(txt),
          linkCount: menu.querySelectorAll("a").length,
        };
      });
      await page.keyboard.press("Escape");
      await page.waitForTimeout(150);
      // Scroll down step-by-step with instant behavior to trigger scroll animations before fullPage screenshot
      await page.evaluate(async () => {
        const total = document.body.scrollHeight;
        for (let y = 0; y <= total; y += 350) {
          window.scrollTo({ top: y, behavior: "instant" });
          await new Promise((r) => setTimeout(r, 150));
        }
        window.scrollTo({ top: 0, behavior: "instant" });
      });
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(OUT_DIR, "redesign-home-1440-full.png"), fullPage: true });

      report.headerLogoOrderDesktop = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("header img"));
        const srcs = imgs.map((i) => i.getAttribute("src") || "");
        const headerText = document.querySelector("header")?.innerText || "";
        return {
          count: imgs.length,
          firstIsLT: srcs[0]?.includes("logo.png"),
          secondIsMIU: srcs[1]?.includes("miu-seal.png"),
          hasUgcBadgeInHeader: /UGC\s*·\s*MIU/i.test(headerText),
        };
      });

      // Check rupee glyph presence and unique images across all 47 cards on /courses
      await page.goto(`${BASE}/courses`, { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      report.rupeeRendered = await page.evaluate(() => document.body.innerText.includes("₹"));
      report.uniqueCourseImagesOnCatalog = await page.evaluate(() => {
        const imgs = Array.from(document.querySelectorAll("main img"));
        const srcs = imgs.map((i) => i.getAttribute("src") || "");
        const broken = imgs.filter((i) => !i.complete || i.naturalWidth === 0).length;
        return {
          totalCards: imgs.length,
          uniqueImageUrls: new Set(srcs).size,
          brokenImages: broken,
        };
      });
      await page.screenshot({ path: path.join(OUT_DIR, "redesign-courses-1440.png") });

      // Check /courses?type=short&track=Data%20%26%20AI
      await page.goto(`${BASE}/courses?type=short&track=Data%20%26%20AI`, { waitUntil: "networkidle" });
      const filteredText = await page.evaluate(() => document.body.innerText);
      report.routeParamChecks.coursesFiltered = filteredText.includes("Data Science");

      // Check /book-demo?course=data-science&plan=advance
      await page.goto(`${BASE}/book-demo?course=data-science&plan=advance`, { waitUntil: "networkidle" });
      await page.waitForTimeout(300);
      const bookDemoState = await page.evaluate(() => ({
        hasAdvance: document.body.innerText.includes("Advance"),
        hasDataScience: document.body.innerText.includes("Data Science"),
      }));
      report.routeParamChecks.bookDemoPrefill = bookDemoState;

      // Capture /plans, /miu, /bvoc, /courses/data-science at 1440px
      for (const [slug, name] of [
        ["/plans", "redesign-plans-1440.png"],
        ["/miu", "redesign-miu-1440.png"],
        ["/bvoc", "redesign-bvoc-1440.png"],
        ["/courses/data-science", "redesign-course-detail-1440.png"],
      ]) {
        await page.goto(`${BASE}${slug}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(300);
        await page.screenshot({ path: path.join(OUT_DIR, name) });
      }

      // Enquiry Widget checks on /
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      const widgetAside = page.locator('aside[aria-label="Admissions enquiry assistant"]');
      const chooserVisible = await widgetAside.isVisible();
      await page.screenshot({ path: path.join(OUT_DIR, "redesign-widget-chooser-1440.png") });

      const sendEnquiryBtn = page.getByRole("button", { name: /Send an Enquiry/i });
      await sendEnquiryBtn.click();
      await page.waitForTimeout(250);
      await page.screenshot({ path: path.join(OUT_DIR, "redesign-widget-form-1440.png") });

      const widgetAudit = await page.evaluate(() => {
        const aside = document.querySelector('aside[aria-label="Admissions enquiry assistant"]');
        if (!aside) return { open: false };
        const telLinks = aside.querySelectorAll('a[href^="tel:"]').length;
        return { open: true, telLinks };
      });

      // Submit empty form to check inline validation
      const submitBtn = page.getByRole("button", { name: /Submit Enquiry/i });
      await submitBtn.click();
      await page.waitForTimeout(200);
      const hasValidationError = await page.evaluate(() => {
        const aside = document.querySelector('aside[aria-label="Admissions enquiry assistant"]');
        return aside ? /enter|valid|select|accept/i.test(aside.textContent || "") : false;
      });

      // Press Escape to close form back to chooser
      await page.keyboard.press("Escape");
      await page.waitForTimeout(200);
      const formClosedAfterEscape = !(await page.getByRole("button", { name: /Submit Enquiry/i }).isVisible());

      // Minimise and restore
      await page.getByRole("button", { name: /Minimise admissions enquiry widget/i }).click();
      await page.waitForTimeout(200);
      const pillBtn = page.getByRole("button", { name: /Open admissions enquiry assistant/i });
      const pillVisibleAfterMinimise = await pillBtn.isVisible();
      await pillBtn.click();
      await page.waitForTimeout(200);
      const restoredVisible = await widgetAside.isVisible();

      report.widgetChecks = {
        chooserVisible,
        ...widgetAudit,
        hasValidationError,
        formClosedAfterEscape,
        pillVisibleAfterMinimise,
        restoredVisible,
      };

      // Link audit on /
      await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
      const homeLinks = await page.evaluate(() =>
        Array.from(document.querySelectorAll("a[href]"))
          .map((a) => a.getAttribute("href"))
          .filter((h) => h && h.startsWith("/") && !h.startsWith("//"))
      );
      const uniqueLinks = Array.from(new Set(homeLinks));
      for (const link of uniqueLinks) {
        try {
          const res = await fetch(`${BASE}${link}`);
          report.linkAudit.totalLinksChecked++;
          if (!res.ok) report.linkAudit.failures.push({ link, status: res.status });
        } catch (err) {
          report.linkAudit.failures.push({ link, error: String(err) });
        }
      }

      // Audit Career Opportunities Dialog (zero layout shift) + Program Selectors
      report.careerModalAudit = {};
      for (const width of [1440, 390]) {
        const mctx = await browser.newContext({ viewport: { width, height: 844 } });
        const mpage = await mctx.newPage();
        await mpage.goto(`${BASE}/advanced-diploma/advanced-diploma-data-analytics`, { waitUntil: "networkidle" });
        await mpage.waitForTimeout(200);
        const btn = mpage.getByRole("button", { name: /View Career Opportunities/i });
        const card = mpage.locator("div.editorial-card", { hasText: "Career Opportunities" }).first();
        const beforeRect = await card.boundingBox();
        const beforeScrollHeight = await mpage.evaluate(() => document.documentElement.scrollHeight);

        await btn.click();
        await mpage.waitForTimeout(250);
        const dialog = mpage.getByRole("dialog");
        const dialogVisible = await dialog.isVisible();
        const roleCount = await dialog.locator("ul li").count();
        if (width === 1440) {
          await mpage.screenshot({ path: path.join(OUT_DIR, "redesign-career-modal-1440.png") });
        }
        const afterRect = await card.boundingBox();
        const afterScrollHeight = await mpage.evaluate(() => document.documentElement.scrollHeight);

        await mpage.keyboard.press("Escape");
        await mpage.waitForTimeout(200);
        const closedAfterEscape = !(await dialog.isVisible());

        report.careerModalAudit[`w${width}`] = {
          dialogVisible,
          roleCount,
          closedAfterEscape,
          scrollHeightDiff: afterScrollHeight - beforeScrollHeight,
          cardHeightDiff: beforeRect && afterRect ? Math.round((afterRect.height - beforeRect.height) * 10) / 10 : null,
          cardTopDiff: beforeRect && afterRect ? Math.round((afterRect.y - beforeRect.y) * 10) / 10 : null,
        };
        await mctx.close();
      }

      report.programSelectorAudit = {};
      for (const [label, routePath] of [
        ["short", "/courses/full-stack-web-development"],
        ["diploma", "/advanced-diploma/advanced-diploma-data-analytics"],
        ["bvoc", "/miu/medical-imaging-technology"],
      ]) {
        await page.goto(`${BASE}${routePath}`, { waitUntil: "networkidle" });
        report.programSelectorAudit[label] = await page.evaluate(() => {
          const selects = Array.from(document.querySelectorAll("select"));
          const progSel = selects.find((s) => Array.from(s.options).length >= 10);
          if (!progSel) return { found: false };
          return {
            found: true,
            optionCount: progSel.options.length,
            selectedValue: progSel.value,
          };
        });
      }

      // 2. Overflow checks across 1440, 1280, 768, 390, 360
      const routes = [
        "/",
        "/courses",
        "/courses/data-science",
        "/plans",
        "/miu",
        "/bvoc",
        "/advanced-diploma",
        "/book-demo",
        "/jobs",
        "/blog",
        "/contact",
      ];
      const viewports = [
        { width: 1440, height: 900 },
        { width: 1280, height: 800 },
        { width: 768, height: 1024 },
        { width: 390, height: 844 },
        { width: 360, height: 780 },
      ];

      for (const vp of viewports) {
        const vctx = await browser.newContext({ viewport: vp });
        const vpage = await vctx.newPage();
        for (const r of routes) {
          await vpage.goto(`${BASE}${r}`, { waitUntil: "networkidle" });
          await vpage.waitForTimeout(150);
          const check = await vpage.evaluate(() => ({
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
          }));
          if (check.scrollWidth > check.innerWidth) {
            report.overflowChecks.push({ route: r, width: vp.width, ...check });
          }
          if (vp.width === 390 && ["/", "/courses", "/plans", "/miu", "/courses/data-science"].includes(r)) {
            const safeName = r === "/" ? "home" : r.replace(/\//g, "-").replace(/^-/, "");
            await vpage.screenshot({ path: path.join(OUT_DIR, `redesign-${safeName}-390.png`) });
          }
        }
        await vctx.close();
      }

      await ctx1440.close();
    } finally {
      await browser.close();
    }

    fs.writeFileSync(path.join(OUT_DIR, "qa-redesign-report.json"), JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
    if (report.overflowChecks.length > 0 || report.linkAudit.failures.length > 0 || report.consoleErrors.length > 0) {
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
