import { chromium } from "playwright-core";
import fs from "fs";
import path from "path";

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const posterDir = path.resolve("public/img/posters");
fs.mkdirSync(posterDir, { recursive: true });

async function renderHtmlToWebp(page, html, width, height, outPath) {
  await page.setViewportSize({ width, height });
  await page.setContent(html, { waitUntil: "load" });
  const dataUrl = await page.evaluate(() => {
    const c = document.querySelector("canvas");
    return c.toDataURL("image/webp", 0.92);
  });
  const base64 = dataUrl.replace(/^data:image\/webp;base64,/, "");
  fs.writeFileSync(outPath, Buffer.from(base64, "base64"));
  console.log("Generated:", path.relative(process.cwd(), outPath), fs.statSync(outPath).size, "bytes");
}

async function main() {
  const browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });
  const page = await browser.newPage();

  const globeHtml = `<!doctype html>
  <html><body style="margin:0;background:transparent;display:flex;align-items:center;justify-content:center;width:720px;height:720px;">
  <canvas id="c" width="720" height="720"></canvas>
  <script>
    const c = document.getElementById('c');
    const ctx = c.getContext('2d');
    const cx = 360, cy = 360, R = 245;

    // Atmosphere halo
    const grad = ctx.createRadialGradient(cx, cy, R*0.65, cx, cy, R*1.18);
    grad.addColorStop(0, 'rgba(10, 21, 64, 0.85)');
    grad.addColorStop(0.78, 'rgba(47, 107, 255, 0.22)');
    grad.addColorStop(1, 'rgba(56, 207, 234, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, R*1.18, 0, Math.PI*2);
    ctx.fill();

    // Inner globe body
    ctx.fillStyle = 'rgba(6, 13, 40, 0.92)';
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI*2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 207, 234, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Orbit ring
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.22);
    ctx.scale(1, 0.34);
    ctx.strokeStyle = 'rgba(56, 207, 234, 0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, R*1.18, 0, Math.PI*2);
    ctx.stroke();
    ctx.restore();

    // Fibonacci points projected onto hemisphere
    const N = 1200;
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = ga * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      if (z < -0.15) continue;
      const px = cx + x * R * 0.96;
      const py = cy - y * R * 0.96;
      const alpha = 0.2 + Math.max(0, z) * 0.78;
      ctx.fillStyle = i % 5 === 0 ? \`rgba(56, 207, 234, \${alpha})\` : \`rgba(47, 107, 255, \${alpha})\`;
      ctx.beginPath();
      ctx.arc(px, py, z > 0.5 ? 2.4 : 1.7, 0, Math.PI*2);
      ctx.fill();
    }

    // Arc connecting India (right-center) & NJ USA (upper-left)
    const p1 = { x: cx + R*0.48, y: cy - R*0.14 };
    const p2 = { x: cx - R*0.56, y: cy - R*0.42 };
    const ctrl = { x: cx - 10, y: cy - R*1.15 };
    ctx.strokeStyle = '#38CFEA';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.quadraticCurveTo(ctrl.x, ctrl.y, p2.x, p2.y);
    ctx.stroke();

    for (const pt of [p1, p2]) {
      ctx.fillStyle = '#FFDD00';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI*2);
      ctx.fill();
    }
  </script></body></html>`;

  const showcaseHtml = `<!doctype html>
  <html><body style="margin:0;background:transparent;display:flex;align-items:center;justify-content:center;width:520px;height:520px;">
  <canvas id="s" width="520" height="520"></canvas>
  <script>
    const c = document.getElementById('s');
    const ctx = c.getContext('2d');
    const cx = 260, cy = 260;
    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 220);
    grad.addColorStop(0, 'rgba(47,107,255,0.28)');
    grad.addColorStop(0.6, 'rgba(56,207,234,0.12)');
    grad.addColorStop(1, 'rgba(4,8,22,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,520,520);

    for (let r = 85; r <= 195; r += 35) {
      ctx.strokeStyle = r === 155 ? 'rgba(56,207,234,0.4)' : 'rgba(47,107,255,0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r*0.55, -0.35, 0, Math.PI*2);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.arc(cx, cy, 90, 0, Math.PI*2);
    ctx.stroke();
  </script></body></html>`;

  await renderHtmlToWebp(page, globeHtml, 720, 720, path.join(posterDir, "hero-globe-poster.webp"));
  await renderHtmlToWebp(page, showcaseHtml, 520, 520, path.join(posterDir, "tracks-showcase-poster.webp"));

  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
