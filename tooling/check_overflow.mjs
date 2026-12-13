import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const server = spawn("cmd.exe", ["/c", "npx", "next", "start", "-p", "3005"], {
    cwd: path.resolve(__dirname, ".."),
    stdio: "pipe",
  });
  await wait(3500);

  // Use Chrome remote debugging to evaluate exact scrollWidth and find offending elements
  const chrome = spawn(
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--remote-debugging-port=9229",
      "--window-size=390,844",
      "about:blank",
    ],
    { stdio: "ignore" }
  );
  await wait(2000);

  const tabsRes = await fetch("http://127.0.0.1:9229/json");
  const tabs = await tabsRes.json();
  const wsUrl = tabs[0].webSocketDebuggerUrl;
  console.log("Connected to CDP:", wsUrl);

  // Use built-in WebSocket in Node 24
  const ws = new WebSocket(wsUrl);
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
  await call("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await call("Page.enable");
  await call("Page.navigate", { url: "http://localhost:3005/" });
  await wait(2500);

  const evalRes = await call("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      const vw = window.innerWidth;
      const sw = document.scrollingElement.scrollWidth;
      const offenders = [];
      for (const el of document.querySelectorAll('*')) {
        const rect = el.getBoundingClientRect();
        if (rect.right > vw + 1) {
          offenders.push({
            tag: el.tagName,
            cls: (el.className || '').toString().slice(0, 80),
            right: Math.round(rect.right),
            width: Math.round(rect.width),
            text: (el.innerText || '').slice(0, 50)
          });
        }
      }
      return { vw, sw, count: offenders.length, offenders: offenders.slice(0, 15) };
    })()`,
  });

  console.log(JSON.stringify(evalRes.result.value, null, 2));

  ws.close();
  chrome.kill();
  server.kill();
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
