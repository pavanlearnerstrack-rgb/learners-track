import { spawn } from "child_process";
import fs from "fs";
import path from "path";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = path.resolve("docs/audit");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

const keyRoutes = [
  "/",
  "/courses",
  "/courses/full-stack-web-development",
  "/advanced-diploma",
  "/advanced-diploma/advanced-diploma-data-analytics",
  "/plans",
  "/miu",
  "/miu/medical-imaging-technology",
  "/book-demo",
  "/verify",
  "/blog",
  "/blog/what-is-a-bvoc-degree",
  "/locations",
  "/locations/hyderabad",
  "/locations/hyderabad/full-stack-web-development",
  "/jobs",
  "/contact",
  "/student",
  "/career-advisor",
];

async function main() {
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", "3008", "-H", "127.0.0.1"], {
    cwd: path.resolve("."),
    stdio: "pipe",
  });

  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const ping = await fetch("http://127.0.0.1:3008/");
      if (ping.ok) break;
    } catch {}
    await wait(500);
  }

  // 1. Check redirects & internal link graph (0 404s)
  const redirectRes = await fetch("http://127.0.0.1:3008/admissions", { redirect: "manual" });
  console.log(`/admissions redirect status: ${redirectRes.status} -> ${redirectRes.headers.get("location")}`);
  if (![301, 307, 308].includes(redirectRes.status)) {
    throw new Error(`Expected permanent redirect for /admissions, got ${redirectRes.status}`);
  }

  const foundLinks = new Set();
  for (const r of keyRoutes) {
    const res = await fetch(`http://127.0.0.1:3008${r}`);
    if (res.status !== 200) throw new Error(`Key route ${r} returned HTTP ${res.status}`);
    const html = await res.text();
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
      foundLinks.add(m[1]);
    }
  }

  let broken = 0;
  const linkArr = [...foundLinks];
  for (let i = 0; i < linkArr.length; i += 10) {
    const batch = linkArr.slice(i, i + 10);
    await Promise.all(
      batch.map(async (href) => {
        const res = await fetch(`http://127.0.0.1:3008${href}`, { redirect: "follow" });
        if (res.status !== 200) {
          console.error(`[BROKEN LINK ${res.status}] ${href}`);
          broken++;
        }
      })
    );
  }
  console.log(`Checked ${linkArr.length} unique internal hrefs across rendered HTML: broken=${broken}`);
  if (broken > 0) throw new Error(`${broken} broken internal links found`);

  // 2. Chrome CDP Overflow Check at 320px, 390px, 768px + Final Screenshots at 390/768/1440px
  const chrome = spawn(
    chromePath,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--remote-debugging-port=9231",
      "about:blank",
    ],
    { stdio: "ignore" }
  );
  await wait(2000);

  const tabsRes = await fetch("http://127.0.0.1:9231/json");
  const tabs = await tabsRes.json();
  const ws = new WebSocket(tabs[0].webSocketDebuggerUrl);
  let id = 1;
  const call = (method, params = {}) =>
    new Promise((resolve) => {
      const msgId = id++;
      const handler = (ev) => {
        const data = JSON.parse(ev.data);
        if (data.id === msgId) {
          ws.removeEventListener("message", handler);
          resolve(data.result);
        }
      };
      ws.addEventListener("message", handler);
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });

  await new Promise((r) => (ws.onopen = r));
  await call("Page.enable");

  const widths = [320, 390, 768];
  const overflowRoutes = [
    "/",
    "/courses",
    "/courses/full-stack-web-development",
    "/advanced-diploma",
    "/plans",
    "/miu",
    "/miu/medical-imaging-technology",
    "/book-demo",
    "/verify",
    "/blog",
    "/jobs",
  ];

  let overflowFails = 0;
  for (const w of widths) {
    await call("Emulation.setDeviceMetricsOverride", {
      width: w,
      height: 844,
      deviceScaleFactor: 1,
      mobile: true,
    });
    for (const r of overflowRoutes) {
      await call("Page.navigate", { url: `http://127.0.0.1:3008${r}` });
      await wait(900);
      const evalRes = await call("Runtime.evaluate", {
        returnByValue: true,
        expression: "JSON.stringify({ vw: window.innerWidth, sw: document.scrollingElement.scrollWidth })",
      });
      const parsed = JSON.parse(evalRes.result.value);
      if (parsed.sw > parsed.vw) {
        console.error(`[OVERFLOW ${w}px] ${r}: scrollWidth=${parsed.sw} > innerWidth=${parsed.vw}`);
        overflowFails++;
      }
    }
  }
  console.log(`Overflow sweep across ${widths.join("/")}px on ${overflowRoutes.length} routes: failures=${overflowFails}`);

  // Final screenshots for verification
  const shots = [
    { url: "/", name: "final-home-390.png", w: 390, h: 844, mobile: true },
    { url: "/", name: "final-home-768.png", w: 768, h: 1024, mobile: true },
    { url: "/", name: "final-home-1440.png", w: 1440, h: 900, mobile: false },
    { url: "/courses/full-stack-web-development", name: "final-course-390.png", w: 390, h: 844, mobile: true },
    { url: "/courses/full-stack-web-development", name: "final-course-1440.png", w: 1440, h: 900, mobile: false },
    { url: "/plans", name: "final-plans-390.png", w: 390, h: 844, mobile: true },
    { url: "/miu", name: "final-miu-390.png", w: 390, h: 844, mobile: true },
    { url: "/book-demo", name: "final-book-demo-390.png", w: 390, h: 844, mobile: true },
    { url: "/jobs", name: "final-jobs-1440.png", w: 1440, h: 900, mobile: false },
  ];

  for (const s of shots) {
    await call("Emulation.setDeviceMetricsOverride", {
      width: s.w,
      height: s.h,
      deviceScaleFactor: 1,
      mobile: !!s.mobile,
    });
    await call("Page.navigate", { url: `http://127.0.0.1:3008${s.url}` });
    await wait(1100);
    const { data } = await call("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(path.join(outDir, s.name), Buffer.from(data, "base64"));
    console.log(`Saved ${s.name}`);
  }

  ws.close();
  chrome.kill();
  server.kill();
  if (overflowFails > 0) process.exit(1);
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
