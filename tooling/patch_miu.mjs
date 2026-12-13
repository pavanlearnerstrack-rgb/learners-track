import fs from "fs";

let content = fs.readFileSync("src/data/miu.ts", "utf8");

content = content
  .replace(/credits: "180 Credits \(NSQF Level 4 to 7\)";/g, 'nsqfLevel: "NSQF Level 4 to 7";\n  reviewed: boolean;')
  .replace(/credits: "180 Credits \(NSQF Level 4 to 7\)",/g, 'nsqfLevel: "NSQF Level 4 to 7",\n    reviewed: false,')
  .replace(/slug: "computer-sciences-and-ites"/g, 'slug: "computer-sciences-ites"')
  .replace(/slug: "machine-learning-and-ai"/g, 'slug: "machine-learning-ai"')
  .replace(/slug: "robotics-and-artificial-intelligence"/g, 'slug: "robotics-artificial-intelligence"');

fs.writeFileSync("src/data/miu.ts", content);
console.log("Updated src/data/miu.ts cleanly");
