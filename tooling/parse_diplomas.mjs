import fs from "fs";
import path from "path";

const dir = "docs/audit/crawled";

const orderedDiplomas = [
  { slug: "advanced-diploma-data-analytics", name: "Advanced Diploma in Data Analytics", track: "Data & AI", duration: "12 months", fee: "₹75,000", feeNumber: 75000, image: "/img/courses/powerbi.webp" },
  { slug: "advanced-diploma-web-technologies", name: "Advanced Diploma in Web Technologies", track: "Development", duration: "9 months", fee: "₹72,000", feeNumber: 72000, image: "/img/courses/frontenddev.webp" },
  { slug: "banking-financial-services-insurance-bfsi", name: "Banking, Financial Services and Insurance (BFSI)", track: "Business", duration: "12 months", fee: "₹65,000", feeNumber: 65000, image: "/img/courses/financialmanagement.webp" },
  { slug: "advanced-diploma-iot-programming-big-data", name: "Advanced Diploma in IoT Programming and Big Data for Professionals", track: "Engineering", duration: "12 months", fee: "₹79,000", feeNumber: 79000, image: "/img/courses/iot.webp" },
  { slug: "advanced-diploma-ecommerce-digital-marketing", name: "Advanced Diploma in E-commerce and Digital Marketing", track: "Business", duration: "9 months", fee: "₹55,000", feeNumber: 55000, image: "/img/courses/digitalmarketing.webp" },
  { slug: "advanced-diploma-robotics-artificial-intelligence", name: "Advanced Diploma in Robotics with Artificial Intelligence", track: "Engineering", duration: "12 months", fee: "₹75,000", feeNumber: 75000, image: "/img/courses/robotics.webp" },
  { slug: "diploma-business-analytics", name: "Diploma in Business Analytics", track: "Data & AI", duration: "12 months", fee: "₹80,000", feeNumber: 80000, image: "/img/courses/datascience.webp" },
  { slug: "mobile-app-development", name: "Mobile App Development (Kotlin, Swift, Dart, JavaScript)", track: "Development", duration: "12 months", fee: "₹68,000", feeNumber: 68000, image: "/img/courses/javaprogramming.webp" },
  { slug: "mern-stack-development", name: "MERN Stack Development", track: "Development", duration: "9 months", fee: "₹72,000", feeNumber: 72000, image: "/img/courses/fullstackdev-course.webp" },
  { slug: "advanced-diploma-data-science-artificial-intelligence", name: "Advanced Diploma in Data Science and Artificial Intelligence", track: "Data & AI", duration: "9 months", fee: "₹60,000", feeNumber: 60000, image: "/img/courses/deeplearning.webp" },
  { slug: "advanced-diploma-cloud-computing-devops", name: "Advanced Diploma in Cloud Computing and DevOps", track: "Engineering", duration: "9 months", fee: "₹65,000", feeNumber: 65000, image: "/img/courses/aws.webp" },
  { slug: "master-generative-ai-machine-learning", name: "Master in Generative AI and Machine Learning", track: "Data & AI", duration: "6 months", fee: "₹47,000", feeNumber: 47000, image: "/img/courses/generativeai.webp" },
  { slug: "advanced-certification-hrms", name: "Advanced Certification in HRMS", track: "Business", duration: "6 months", fee: "Fee on counselling call", feeNumber: null, image: "/img/courses/humanresource.webp" },
];

function parseDiploma(meta) {
  const raw = fs.readFileSync(path.join(dir, `advanced-diploma__${meta.slug}.txt`), "utf8");
  const tokens = raw.split(" | ").map((t) => t.replace(/^\| /, "").replace(/ \|$/, "").trim()).filter(Boolean);

  const idxOf = (label, from = 0) => tokens.findIndex((t, i) => i >= from && t === label);

  const modeIdx = idxOf("Mode");
  const mode = modeIdx > 0 ? tokens[modeIdx - 1] : "Live online";

  const eligLabel = idxOf("Eligibility");
  const feeLabel = idxOf("Fee", eligLabel);
  const eligibility = eligLabel > -1 ? tokens[eligLabel + 1] : "";

  const toolsStart = idxOf("Tools and topics you will work with");
  const doStart = idxOf("What you will be able to do");
  const sylStart = idxOf("Syllabus", doStart);
  const careerStart = idxOf("Roles this program prepares you for", sylStart);
  const talkStart = idxOf("Talk to a counsellor", careerStart);

  const tools = toolsStart > -1 && doStart > toolsStart ? tokens.slice(toolsStart + 1, doStart) : [];
  const outcomes = doStart > -1 && sylStart > doStart ? tokens.slice(doStart + 1, sylStart) : [];

  // Syllabus months: entries starting after "Open a month to see its topics." until careerStart or "Career opportunities"
  const careerHeading = idxOf("Career opportunities", sylStart);
  const sylEnd = careerHeading > -1 ? careerHeading : careerStart;
  const sylTokens = sylStart > -1 && sylEnd > sylStart ? tokens.slice(sylStart + 2, sylEnd) : [];

  const modules = [];
  let cur = null;
  for (let i = 0; i < sylTokens.length; i++) {
    const tk = sylTokens[i];
    if (/^\d{2}$/.test(tk) && i + 1 < sylTokens.length) {
      if (cur) modules.push(cur);
      cur = { number: tk, title: sylTokens[++i], topics: [] };
    } else if (/^Month\s+\d+/i.test(tk)) {
      if (cur) modules.push(cur);
      cur = { number: String(modules.length + 1).padStart(2, "0"), title: tk, topics: [] };
    } else if (cur) {
      cur.topics.push(tk);
    }
  }
  if (cur) modules.push(cur);

  const roles = careerStart > -1 && talkStart > careerStart ? tokens.slice(careerStart + 1, talkStart) : [];

  const faqStart = idxOf("Ask the advisor", talkStart);
  const guidesStart = idxOf("Guides and career advice", faqStart > -1 ? faqStart : 0);
  const relatedStart = idxOf("Related programs", faqStart > -1 ? faqStart : 0);
  const faqEnd = guidesStart > -1 ? guidesStart : relatedStart;
  const faqTokens = faqStart > -1 && faqEnd > faqStart ? tokens.slice(faqStart + 1, faqEnd) : [];
  const faqs = [];
  for (let i = 0; i + 1 < faqTokens.length; i += 2) {
    faqs.push({ q: faqTokens[i], a: faqTokens[i + 1] });
  }

  return {
    ...meta,
    mode,
    eligibility,
    tools,
    outcomes,
    modules,
    roles,
    faqs,
  };
}

const results = orderedDiplomas.map(parseDiploma);
for (const r of results) {
  console.log(
    `${r.slug}: tools=${r.tools.length}, outcomes=${r.outcomes.length}, modules=${r.modules.length}, roles=${r.roles.length}, faqs=${r.faqs.length}`
  );
}
fs.writeFileSync("docs/audit/structured/diplomas-parsed.json", JSON.stringify(results, null, 2));
