const { spawn, execFile } = require("child_process");
const path = require("path");
const fs = require("fs");

const chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = path.resolve(__dirname, "..", "public", "screenshots");

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function runChromeScreenshot(url, outPath, width, height) {
  return new Promise((resolve, reject) => {
    const args = [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      `--window-size=${width},${height}`,
      `--screenshot=${outPath}`,
      url,
    ];
    execFile(chromePath, args, (err) => {
      if (err) return reject(err);
      resolve();
    });
  });
}

async function main() {
  console.log("Starting next start on port 3000...");
  const server = spawn("cmd.exe", ["/c", "npx", "next", "start", "-p", "3000"], {
    cwd: path.resolve(__dirname, ".."),
    stdio: "pipe",
  });

  server.stdout.on("data", (d) => process.stdout.write(d.toString()));
  server.stderr.on("data", (d) => process.stderr.write(d.toString()));

  // Wait 4 seconds for server to be ready
  await wait(4500);

  const targets = [
    { url: "http://localhost:3000/", name: "home-1440.png", w: 1440, h: 900 },
    { url: "http://localhost:3000/", name: "home-768.png", w: 768, h: 1024 },
    { url: "http://localhost:3000/", name: "home-390.png", w: 390, h: 844 },
    {
      url: "http://localhost:3000/courses/full-stack-web-development",
      name: "course-1440.png",
      w: 1440,
      h: 900,
    },
    {
      url: "http://localhost:3000/courses/full-stack-web-development",
      name: "course-768.png",
      w: 768,
      h: 1024,
    },
    {
      url: "http://localhost:3000/courses/full-stack-web-development",
      name: "course-390.png",
      w: 390,
      h: 844,
    },
  ];

  for (const t of targets) {
    const filePath = path.join(outDir, t.name);
    console.log(`Capturing ${t.url} at ${t.w}x${t.h} -> ${t.name}...`);
    try {
      await runChromeScreenshot(t.url, filePath, t.w, t.h);
      console.log(`Saved: ${filePath}`);
    } catch (e) {
      console.error(`Failed ${t.name}:`, e.message);
    }
  }

  console.log("Stopping server...");
  server.kill();
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
