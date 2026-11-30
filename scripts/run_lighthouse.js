const { spawn, exec } = require("child_process");
const path = require("path");
const fs = require("fs");

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main() {
  console.log("Starting server for Lighthouse audit...");
  const server = spawn("cmd.exe", ["/c", "npx", "next", "start", "-p", "3000"], {
    cwd: path.resolve(__dirname, ".."),
    stdio: "pipe",
  });

  await wait(3000);

  const outJson = path.resolve(__dirname, "..", "public", "screenshots", "lighthouse-report.json");
  const cmd = `npx lighthouse http://localhost:3000 --output=json --output-path="${outJson}" --chrome-flags="--headless=new --no-sandbox" --form-factor=mobile --screenEmulation.mobile=true --throttling-method=provided --only-categories=performance,accessibility,best-practices,seo`;

  console.log("Running Lighthouse mobile audit...");
  exec(cmd, { maxBuffer: 1024 * 1024 * 20 }, (err, stdout, stderr) => {
    server.kill();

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
