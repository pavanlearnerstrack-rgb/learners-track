import fs from "fs";

function extractText(filePath) {
  const html = fs.readFileSync(filePath, "utf8");
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " | ")
    .replace(/\s+/g, " ")
    .replace(/(\|\s*)+/g, " | ");
}

if (process.argv[2]) {
  console.log(extractText(process.argv[2]));
}
