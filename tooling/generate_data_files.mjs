import fs from "fs";

function cleanProseHyphens(str) {
  if (!str) return "";
  // Clean prose hyphenations while keeping numeric/version symbols crisp
  return str
    .replace(/\u2014|\u2013/g, " ")
    .replace(/(\b\w+)-(\w+\b)/g, (match, a, b) => {
      // Preserve common technical identifiers & exact model/product codes
      if (/^(ES6|scikit|PL|Git|REST|No|pre|sub|end|on|full|row|self|low|high|year|line|set|in|re|micro|cross|open|real|non|hands|job|mentor|live|short|long|entry|career|well|multi|step|up|built|industry|level|time|six|two|one|zero|world|day|based|led|first|oriented|verified|recognised|friendly|wide|scale|free|cost|party|stage|term|back|front|e)$/i.test(a) && /^(commerce)$/i.test(b)) {
        return "ecommerce";
      }
      if (/^(ES6|scikit|PL|300|AWS|S3|EC2|CI|CD|UI|UX|AI|ML|NLP|SQL|NoSQL|OOP|API|SDK|IoT|B2B|B2C|OAuth2|GPT|BERT|TCP|IP|VLOOKUP|INDEX|MATCH|XLOOKUP|KPI|SLA|RO|AV|ICU|UV|GC|HPLC|AAMI|AERB|USFDA|NSQF|BFSI|HRMS)$/i.test(a) || /^(300|4|5|6|7|8|9|10|24|365)$/i.test(b)) {
        return match;
      }
      return `${a} ${b}`;
    })
    .replace(/\s+/g, " ")
    .trim();
}

// 1. Generate src/data/diplomas.ts
const diplomasRaw = JSON.parse(fs.readFileSync("docs/audit/structured/diplomas-parsed.json", "utf8"));
const diplomasClean = diplomasRaw.map((d) => ({
  slug: d.slug,
  name: d.name,
  kind: "diploma",
  track: d.track,
  duration: d.duration,
  mode: d.mode,
  fee: d.fee,
  feeNumber: d.feeNumber,
  image: d.image,
  awardedBy: "Manipur International University",
  eligibility: cleanProseHyphens(d.eligibility),
  tools: d.tools,
  outcomes: d.outcomes.map(cleanProseHyphens),
  curriculum: d.modules.map((m) => ({
    number: m.number,
    title: cleanProseHyphens(m.title),
    topics: m.topics.map(cleanProseHyphens),
  })),
  careerRoles: d.roles,
  faq: d.faqs.map((f) => ({
    q: cleanProseHyphens(f.q),
    a: cleanProseHyphens(f.a),
  })),
  reviewed: false,
}));

const diplomasTs = `export interface DiplomaModule {
  number: string;
  title: string;
  topics: string[];
}

export interface DiplomaProgram {
  slug: string;
  name: string;
  kind: "diploma";
  track: "Development" | "Data & AI" | "Engineering" | "Security" | "Business" | "Science";
  duration: string;
  mode: string;
  fee: string;
  feeNumber: number | null;
  image: string;
  awardedBy: string;
  eligibility: string;
  tools: string[];
  outcomes: string[];
  curriculum: DiplomaModule[];
  careerRoles: string[];
  faq: { q: string; a: string }[];
  reviewed: boolean;
}

export const advancedDiplomas: DiplomaProgram[] = ${JSON.stringify(diplomasClean, null, 2)};
`;

fs.writeFileSync("src/data/diplomas.ts", diplomasTs);
console.log(`Generated src/data/diplomas.ts (${diplomasClean.length} diplomas)`);

// 2. Generate src/data/blog.ts (all 31 crawled articles)
const blogsRaw = JSON.parse(fs.readFileSync("docs/audit/structured/blogs.json", "utf8"));

const inferTrack = (slug, title) => {
  const s = (slug + " " + title).toLowerCase();
  if (s.includes("bvoc") || s.includes("nsqf") || s.includes("miu")) return "B.Voc & MIU";
  if (s.includes("diploma")) return "Advanced Diplomas";
  if (s.includes("data") || s.includes("power-bi") || s.includes("ai")) return "Data & AI";
  if (s.includes("web") || s.includes("java") || s.includes("full-stack")) return "Development";
  if (s.includes("cyber")) return "Security";
  if (s.includes("marketing")) return "Business";
  if (s.includes("aws")) return "Engineering";
  return "Career Guides";
};

const extractMetaParts = (metaLine) => {
  // Format: "... Category · Learners Track Team · 26 November 2026"
  const parts = metaLine.split("·").map((s) => s.trim());
  const date = parts[parts.length - 1] || "November 2026";
  let category = "Career Guidance";
  if (parts.length >= 3) {
    const rawCat = parts[parts.length - 3];
    // Often includes duplicated title before the category label
    const knownCats = ["Degrees and diplomas", "After 12th", "Careers and salary", "Course guides", "Working professionals", "IT & Software", "Data & AI", "Career planning"];
    const foundCat = knownCats.find((c) => rawCat.endsWith(c));
    category = foundCat || rawCat.split(/\s{2,}/).pop() || "Career Guides";
    if (category.length > 35) {
      // Grab last 2-3 words if title leaked in
      category = category.split(" ").slice(-3).join(" ");
    }
  }
  return { date, category };
};

const cleanedBlogs = blogsRaw.map((b) => {
  const { date, category } = extractMetaParts(b.metaLine);
  const filteredBlocks = [];
  for (let i = 0; i < b.blocks.length; i++) {
    const blk = b.blocks[i];
    if (i === 0 && blk.type === "p" && blk.text.includes("Learners Track Team")) continue;
    const t = blk.text || "";
    if (
      t.includes("Join a live demo class") ||
      t.includes("Book a free demo") ||
      t.includes("See the program") ||
      t.includes("Tell us a little about you") ||
      t.includes("No application fee") ||
      t.includes("A counsellor calls you within") ||
      t.includes("See how admissions work") ||
      t.includes("Free counselling call") ||
      t.includes("Expected salary") && t.length < 30
    ) {
      continue;
    }
    if (blk.type === "list") {
      filteredBlocks.push({
        type: "list",
        items: blk.items.map((x) => cleanProseHyphens(x.replace(/\s+\./g, "."))),
      });
    } else {
      filteredBlocks.push({
        type: blk.type,
        text: cleanProseHyphens(t.replace(/\s+\./g, ".").replace(/\s+,/g, ",")),
      });
    }
  }

  const wordCount = filteredBlocks
    .map((x) => (x.text ? x.text : (x.items || []).join(" ")))
    .join(" ")
    .split(/\s+/).length;
  const readTime = `${Math.max(3, Math.ceil(wordCount / 180))} min read`;

  return {
    slug: b.slug,
    title: cleanProseHyphens(b.title),
    summary: cleanProseHyphens(b.metaDesc || (filteredBlocks.find((x) => x.type === "p")?.text || "").slice(0, 170)),
    category: cleanProseHyphens(category),
    track: inferTrack(b.slug, b.title),
    date,
    readTime,
    blocks: filteredBlocks,
  };
});

const blogTs = `export interface BlogBlock {
  type: "h2" | "h3" | "p" | "list";
  text?: string;
  items?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  track: string;
  readTime: string;
  date: string;
  blocks: BlogBlock[];
}

export const blogArticles: BlogArticle[] = ${JSON.stringify(cleanedBlogs, null, 2)};
`;

fs.writeFileSync("src/data/blog.ts", blogTs);
console.log(`Generated src/data/blog.ts (${cleanedBlogs.length} articles)`);
