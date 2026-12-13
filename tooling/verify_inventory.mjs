import fs from "fs";
import path from "path";
import { spawn } from "child_process";

function countMatches(filePath, regex) {
  const txt = fs.readFileSync(filePath, "utf8");
  return (txt.match(regex) || []).length;
}

function parseSlugs(filePath, pattern) {
  const txt = fs.readFileSync(filePath, "utf8");
  return Array.from(txt.matchAll(pattern)).map((m) => m[1]);
}

async function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  const checkHttp = process.argv.includes("--http");

  const shortSlugs = parseSlugs("src/lib/programs.ts", /id:\s*"[^"]+",\s*\r?\n\s*name:\s*"[^"]+",\s*\r?\n\s*slug:\s*"([^"]+)"/g);
  const diplomaSlugs = parseSlugs("src/data/diplomas.ts", /"slug":\s*"([^"]+)"/g);
  const miuSlugs = parseSlugs("src/data/miu.ts", /slug:\s*"([^"]+)"/g);
  const blogSlugs = parseSlugs("src/data/blog.ts", /"slug":\s*"([^"]+)"/g);
  const citySlugs = parseSlugs("src/data/locations.ts", /slug:\s*"([^"]+)"/g);

  const counts = {
    shortPrograms: shortSlugs.length,
    advancedDiplomas: diplomaSlugs.length,
    bvocDegrees: miuSlugs.length,
    totalPrograms: shortSlugs.length + diplomaSlugs.length + miuSlugs.length,
    blogPosts: blogSlugs.length,
    locations: citySlugs.length,
    hyderabadCoursePages: shortSlugs.length,
  };

  console.log("Inventory counts:", JSON.stringify(counts, null, 2));

  const assertions = [
    ["shortPrograms", counts.shortPrograms, 22],
    ["advancedDiplomas", counts.advancedDiplomas, 13],
    ["bvocDegrees", counts.bvocDegrees, 12],
    ["totalPrograms", counts.totalPrograms, 47],
    ["blogPosts", counts.blogPosts, 31],
    ["locations", counts.locations, 13],
    ["hyderabadCoursePages", counts.hyderabadCoursePages, 22],
  ];

  let failed = false;
  for (const [label, got, expected] of assertions) {
    if (got !== expected) {
      console.error(`[FAIL] Expected ${label} === ${expected}, got ${got}`);
      failed = true;
    } else {
      console.log(`[PASS] ${label}: ${got}`);
    }
  }

  if (failed) process.exit(1);

  if (!checkHttp) {
    console.log("Data layer counts verified cleanly. Pass --http after building routes to assert 200 status on every URL.");
    return;
  }

  const allRoutes = [
    "/",
    "/courses",
    "/advanced-diploma",
    "/bvoc",
    "/miu",
    "/plans",
    "/collaborations",
    "/about",
    "/mentors",
    "/jobs",
    "/blog",
    "/locations",
    "/verify",
    "/career-advisor",
    "/book-demo",
    "/contact",
    "/refer",
    "/student",
    "/privacy-policy",
    "/terms-and-conditions",
    "/refund-policy",
    ...shortSlugs.map((s) => `/courses/${s}`),
    ...diplomaSlugs.map((s) => `/advanced-diploma/${s}`),
    ...miuSlugs.map((s) => `/miu/${s}`),
    ...blogSlugs.map((s) => `/blog/${s}`),
    ...citySlugs.map((s) => `/locations/${s}`),
    ...shortSlugs.map((s) => `/locations/hyderabad/${s}`),
  ];

  console.log(`Verifying HTTP 200 on ${allRoutes.length} routes...`);
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", "3007", "-H", "127.0.0.1"], {
    cwd: path.resolve("."),
    stdio: "pipe",
  });
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      const ping = await fetch("http://127.0.0.1:3007/");
      if (ping.ok) break;
    } catch {}
    await wait(500);
  }

  let bad = 0;
  for (let i = 0; i < allRoutes.length; i += 10) {
    const batch = allRoutes.slice(i, i + 10);
    await Promise.all(
      batch.map(async (route) => {
        try {
          const res = await fetch(`http://127.0.0.1:3007${route}`, { redirect: "manual" });
          if (res.status !== 200) {
            console.error(`[HTTP ${res.status}] ${route}`);
            bad++;
          }
        } catch (err) {
          console.error(`[ERR] ${route}: ${err.message}`);
          bad++;
        }
      })
    );
  }

  server.kill();
  if (bad > 0) {
    console.error(`[FAIL] ${bad} routes did not return HTTP 200`);
    process.exit(1);
  }
  console.log(`[PASS] All ${allRoutes.length} routes returned HTTP 200!`);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
