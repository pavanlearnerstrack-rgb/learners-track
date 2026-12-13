const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = path.resolve(__dirname, "..", "docs", "audit");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  const step = process.argv[2] || "all";
  console.log("Starting next start on port 3006...");
  const server = spawn("cmd.exe", ["/c", "npx", "next", "start", "-p", "3006"], {
    cwd: path.resolve(__dirname, ".."),
    stdio: "pipe",
  });

  await wait(3500);

  const chrome = spawn(
    chromePath,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--remote-debugging-port=9230",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  await wait(2000);

  const tabsRes = await fetch("http://127.0.0.1:9230/json");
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

  const targets =
    step === "step1"
      ? [
          { url: "http://localhost:3006/", name: "step1-home-1440.png", w: 1440, h: 900, mobile: false },
          { url: "http://localhost:3006/", name: "step1-home-768.png", w: 768, h: 1024, mobile: true },
          { url: "http://localhost:3006/", name: "step1-home-390.png", w: 390, h: 844, mobile: true },
          { url: "http://localhost:3006/", name: "step1-footer-390.png", w: 390, h: 844, mobile: true, scrollBottom: true },
        ]
      : step === "step4"
        ? [
            { url: "http://localhost:3006/courses", name: "step4-courses-1440.png", w: 1440, h: 900, mobile: false },
            { url: "http://localhost:3006/courses", name: "step4-courses-390.png", w: 390, h: 844, mobile: true },
            { url: "http://localhost:3006/courses/full-stack-web-development", name: "step4-course-1440.png", w: 1440, h: 900, mobile: false },
            { url: "http://localhost:3006/courses/full-stack-web-development", name: "step4-course-390.png", w: 390, h: 844, mobile: true },
            { url: "http://localhost:3006/advanced-diploma", name: "step4-diploma-hub-1440.png", w: 1440, h: 900, mobile: false },
            { url: "http://localhost:3006/advanced-diploma/advanced-diploma-data-analytics", name: "step4-diploma-detail-390.png", w: 390, h: 844, mobile: true },
            { url: "http://localhost:3006/miu", name: "step4-miu-1440.png", w: 1440, h: 900, mobile: false },
            { url: "http://localhost:3006/miu/medical-imaging-technology", name: "step4-miu-detail-390.png", w: 390, h: 844, mobile: true },
          ]
        : [
          { url: "http://localhost:3006/", name: "home-1440.png", w: 1440, h: 900, mobile: false },
          { url: "http://localhost:3006/", name: "home-768.png", w: 768, h: 1024, mobile: true },
          { url: "http://localhost:3006/", name: "home-390.png", w: 390, h: 844, mobile: true },
          { url: "http://localhost:3006/courses", name: "courses-1440.png", w: 1440, h: 900, mobile: false },
          { url: "http://localhost:3006/courses", name: "courses-768.png", w: 768, h: 1024, mobile: true },
          { url: "http://localhost:3006/courses", name: "courses-390.png", w: 390, h: 844, mobile: true },
          { url: "http://localhost:3006/courses/full-stack-web-development", name: "course-1440.png", w: 1440, h: 900, mobile: false },
          { url: "http://localhost:3006/courses/full-stack-web-development", name: "course-390.png", w: 390, h: 844, mobile: true },
          { url: "http://localhost:3006/plans", name: "plans-1440.png", w: 1440, h: 900, mobile: false },
          { url: "http://localhost:3006/plans", name: "plans-390.png", w: 390, h: 844, mobile: true },
          { url: "http://localhost:3006/miu", name: "miu-1440.png", w: 1440, h: 900, mobile: false },
          { url: "http://localhost:3006/miu", name: "miu-390.png", w: 390, h: 844, mobile: true },
          { url: "http://localhost:3006/verify", name: "verify-390.png", w: 390, h: 844, mobile: true },
          { url: "http://localhost:3006/book-demo", name: "book-demo-390.png", w: 390, h: 844, mobile: true },
        ];

  for (const t of targets) {
    const filePath = path.join(outDir, t.name);
    await call("Emulation.setDeviceMetricsOverride", {
      width: t.w,
      height: t.h,
      deviceScaleFactor: 1,
      mobile: !!t.mobile,
    });
    await call("Page.navigate", { url: t.url });
    await wait(1400);
    if (t.scrollBottom) {
      await call("Runtime.evaluate", {
        expression: "window.scrollTo(0, document.body.scrollHeight - window.innerHeight);",
      });
      await wait(400);
    }
    const ov = await call("Runtime.evaluate", {
      returnByValue: true,
      expression: "JSON.stringify({ vw: window.innerWidth, sw: document.scrollingElement.scrollWidth })",
    });
    const { data } = await call("Page.captureScreenshot", { format: "png" });
    fs.writeFileSync(filePath, Buffer.from(data, "base64"));
    console.log(`Saved ${t.name} (${t.w}x${t.h}) overflow=${ov?.result?.value}`);
  }

  ws.close();
  chrome.kill();
  server.kill();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
