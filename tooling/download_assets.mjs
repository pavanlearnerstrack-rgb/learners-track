import fs from "fs";
import path from "path";

const assets = [
  "/img/benefits/onlineclassroom.webp",
  "/img/benefits/support.webp",
  "/img/benefits/job.webp",
  "/img/logos/dream-space.webp",
  "/img/logos/fest-go.webp",
  "/img/logos/hm.webp",
  "/img/logos/lt-supercom.webp",
  "/img/logos/oodkind.webp",
  "/img/logos/sofzenix.webp",
  "/img/logos/vastu-neenv.webp",
  "/img/logos/vault-sphere.webp",
  "/img/logos/konis.webp",
  "/img/logos/mbcc.webp",
  "/img/logos/richwaves.webp",
  "/img/logos/seeko-biotics.webp",
  "/img/logos/technopoints.webp",
  "/img/logos/worldwide.webp",
];

fs.mkdirSync("public/img/benefits", { recursive: true });
fs.mkdirSync("public/img/logos", { recursive: true });

for (const a of assets) {
  const res = await fetch(`https://www.learnerstrack.com${a}`);
  if (!res.ok) {
    console.error(`FAIL ${a}: ${res.status}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const dest = path.join("public", a.replace(/^\//, ""));
  fs.writeFileSync(dest, buf);
  console.log(`OK ${a} (${buf.length} bytes)`);
}
