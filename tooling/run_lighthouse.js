const { spawn, exec } = require("child_process");
const path = require("path");
const fs = require("fs");

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Starting server on port 3009 for Lighthouse audit...");
  const nextBin = path.resolve(__dirname, "..", "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", "3009", "-H", "127.0.0.1"], {
    cwd: path.resolve(__dirname, ".."),
    stdio: "pipe",
  });

  for (let i = 0; i < 30; i++) {
    try {
      const r = await fetch("http://127.0.0.1:3009/");
      if (r.ok) break;
    } catch {}
    await wait(500);
  }

  const outDir = path.resolve(__dirname, "..", "docs", "audit");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const outJson = path.join(outDir, "lighthouse-report.json");
  const cmd = `npx --yes lighthouse http://127.0.0.1:3009 --output=json --output-path="${outJson}" --chrome-flags="--headless=new --no-sandbox" --form-factor=mobile --screenEmulation.mobile=true --throttling-method=provided --only-categories=performance,accessibility,best-practices,seo`;

  console.log("Running Lighthouse mobile audit...");
  exec(cmd, { maxBuffer: 1024 * 1024 * 20 }, (err, stdout, stderr) => {
    server.kill();

    if (err) console.error("LIGHTHOUSE EXEC ERR:", err.message, stderr);
    if (fs.existsSync(outJson)) {
      const data = JSON.parse(fs.readFileSync(outJson, "utf8"));
      const cats = data.categories;
      console.log("LIGHTHOUSE SCORES:");
      console.log(`Performance: ${Math.round((cats.performance?.score || 0) * 100)}`);
      console.log(`Accessibility: ${Math.round((cats.accessibility?.score || 0) * 100)}`);
      console.log(`Best Practices: ${Math.round((cats["best-practices"]?.score || 0) * 100)}`);
      console.log(`SEO: ${Math.round((cats.seo?.score || 0) * 100)}`);
    } else {
      console.error("No report generated:", err || stderr);
    }
    process.exit(0);
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
