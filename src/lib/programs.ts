import { diplomaMeta, miuMeta } from "@/data/catalog-meta";

export type ProgramKind = "short" | "diploma" | "bvoc";
export type ProgramTrack =
  | "Development"
  | "Data & AI"
  | "Engineering"
  | "Security"
  | "Business"
  | "Science"
  | "Healthcare";

export interface Program {
  id: string;
  name: string;
  slug: string;
  kind: ProgramKind;
  href: string;
  track: "Development" | "Data & AI" | "Engineering" | "Security" | "Business" | "Science";
  domainLabel?: string;
  duration: string;
  liveHours: string;
  smartFee: string;
  smartFeeNumber: number;
  advanceFee: string;
  advanceFeeNumber: number;
  feeLabel: string;
  feeNumber: number;
  popular?: boolean;
  tools: string[];
  toolsSummary: string;
  description: string;
  projectsCount: number;
  image: string;
  levelLabel: "Certificate" | "Advanced Diploma" | "UGC B.Voc Degree";
}

export const shortCourseImages: Record<string, string> = {
  "full-stack-web-development": "/img/courses/fullstackdev-course.webp",
  "back-end-web-development": "/img/courses/backenddev.webp",
  "front-end-web-development": "/img/courses/frontenddev.webp",
  "java-programming": "/img/courses/javaprogramming.webp",
  python: "/img/courses/python.webp",
  "data-science": "/img/courses/datascience.webp",
  "generative-ai": "/img/courses/generativeai.webp",
  "deep-learning": "/img/courses/deeplearning.webp",
  "machine-learning-and-ai": "/img/courses/machinelearning.webp",
  "power-bi": "/img/courses/powerbi.webp",
  iot: "/img/courses/iot.webp",
  autocad: "/img/courses/autocad.webp",
  aws: "/img/courses/aws.webp",
  "embedded-systems": "/img/courses/embeddedsystems.webp",
  robotics: "/img/courses/robotics.webp",
  vlsi: "/img/courses/vlsi.webp",
  "cyber-security-and-ethical-hacking": "/img/courses/cybersecurity.webp",
  "digital-marketing": "/img/courses/digitalmarketing.webp",
  finance: "/img/courses/financialmanagement.webp",
  "human-resource": "/img/courses/humanresource.webp",
  "genetic-engineering": "/img/courses/geneticengineering.webp",
  "nano-technology": "/img/courses/nanotechnology.webp",
};

interface ShortRaw {
  id: string;
  name: string;
  slug: string;
  track: Program["track"];
  duration: string;
  liveHours: string;
  smartFee: string;
  smartFeeNumber: number;
  advanceFee: string;
  advanceFeeNumber: number;
  popular?: boolean;
  tools: string[];
  toolsSummary: string;
  description: string;
  projectsCount: number;
}

const shortRawList: ShortRaw[] = [
  // 1. Development
  {
    id: "fswd",
    name: "Full Stack Web Development",
    slug: "full-stack-web-development",
    track: "Development",
    duration: "6 Months",
    liveHours: "60+ hours",
    smartFee: "₹7,999",
    smartFeeNumber: 7999,
    advanceFee: "₹9,999",
    advanceFeeNumber: 9999,
    popular: true,
    tools: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express", "PostgreSQL", "MongoDB"],
    toolsSummary: "HTML, CSS, JavaScript, React +4 more",
    description: "Complete full stack engineering covering modern frontend frameworks, scalable backend APIs, database management, and cloud deployment.",
    projectsCount: 4,
  },
  {
    id: "bewd",
    name: "Back End Web Development",
    slug: "back-end-web-development",
    track: "Development",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["Node.js", "Python", "SQL", "NoSQL", "REST APIs"],
    toolsSummary: "Node.js, Python, SQL, NoSQL +1 more",
    description: "Server architecture, authentication systems, database schema modeling, and microservices API development.",
    projectsCount: 3,
  },
  {
    id: "fewd",
    name: "Front End Web Development",
    slug: "front-end-web-development",
    track: "Development",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["HTML", "CSS", "JavaScript", "React", "Vue"],
    toolsSummary: "HTML, CSS, JavaScript, React +1 more",
    description: "Modern interactive user interface engineering, component lifecycles, state architecture, and responsive design systems.",
    projectsCount: 3,
  },
  {
    id: "java",
    name: "Java Programming",
    slug: "java-programming",
    track: "Development",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹6,999",
    smartFeeNumber: 6999,
    advanceFee: "₹8,999",
    advanceFeeNumber: 8999,
    tools: ["Java", "OOP", "Data structures", "Multithreading", "JDBC"],
    toolsSummary: "Java, OOP, Data structures, Multithreading +1 more",
    description: "Enterprise application engineering with core object oriented programming, multithreaded systems, and database connectivity.",
    projectsCount: 3,
  },
  {
    id: "python",
    name: "Python",
    slug: "python",
    track: "Development",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["Python", "NumPy", "Pandas", "Matplotlib"],
    toolsSummary: "Python, NumPy, Pandas, Matplotlib",
    description: "Python scripting, data structures, algorithm problem solving, file manipulation, and automation workflows.",
    projectsCount: 3,
  },

  // 2. Data & AI
  {
    id: "ds",
    name: "Data Science",
    slug: "data-science",
    track: "Data & AI",
    duration: "4 Months",
    liveHours: "45+ hours",
    smartFee: "₹6,999",
    smartFeeNumber: 6999,
    advanceFee: "₹8,999",
    advanceFeeNumber: 8999,
    popular: true,
    tools: ["Python", "R", "TensorFlow", "Tableau"],
    toolsSummary: "Python, R, TensorFlow, Tableau",
    description: "Statistical modeling, exploratory data analysis, predictive machine learning pipelines, and executive dashboards.",
    projectsCount: 4,
  },
  {
    id: "genai",
    name: "Generative AI",
    slug: "generative-ai",
    track: "Data & AI",
    duration: "4 Months",
    liveHours: "45+ hours",
    smartFee: "₹6,999",
    smartFeeNumber: 6999,
    advanceFee: "₹8,999",
    advanceFeeNumber: 8999,
    popular: true,
    tools: ["ChatGPT", "Stable Diffusion", "Hugging Face", "Prompt engineering"],
    toolsSummary: "ChatGPT, Stable Diffusion, Hugging Face, Prompt engineering",
    description: "Large language model engineering, prompt design, diffusion image generation pipelines, and autonomous RAG agents.",
    projectsCount: 4,
  },
  {
    id: "dl",
    name: "Deep Learning",
    slug: "deep-learning",
    track: "Data & AI",
    duration: "4 Months",
    liveHours: "45+ hours",
    smartFee: "₹6,999",
    smartFeeNumber: 6999,
    advanceFee: "₹8,999",
    advanceFeeNumber: 8999,
    tools: ["Python", "TensorFlow", "CNNs", "RNNs", "Keras"],
    toolsSummary: "Python, TensorFlow, CNNs, RNNs +1 more",
    description: "Artificial neural networks, convolutional image recognition, recurrent sequence modeling, and optimization techniques.",
    projectsCount: 3,
  },
  {
    id: "mlai",
    name: "Machine Learning & AI",
    slug: "machine-learning-and-ai",
    track: "Data & AI",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["Machine learning", "Deep learning", "NLP", "Computer vision", "TensorFlow"],
    toolsSummary: "Machine learning, Deep learning, NLP, Computer vision +1 more",
    description: "Supervised and unsupervised algorithms, natural language classification, ensemble tuning, and cloud deployment.",
    projectsCount: 3,
  },
  {
    id: "powerbi",
    name: "Power BI",
    slug: "power-bi",
    track: "Data & AI",
    duration: "4 Months",
    liveHours: "45+ hours",
    smartFee: "₹6,999",
    smartFeeNumber: 6999,
    advanceFee: "₹8,999",
    advanceFeeNumber: 8999,
    tools: ["Power BI", "DAX", "Data modelling", "Report automation"],
    toolsSummary: "Power BI, DAX, Data modelling, Report automation",
    description: "Business intelligence analytics, star schema modeling, DAX measures, and automated executive reporting.",
    projectsCount: 3,
  },

  // 3. Engineering
  {
    id: "iot",
    name: "Internet of Things (IoT)",
    slug: "iot",
    track: "Engineering",
    duration: "4 Months",
    liveHours: "45+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    popular: true,
    tools: ["Arduino", "Raspberry Pi", "MQTT", "AWS IoT", "Sensors"],
    toolsSummary: "Arduino, Raspberry Pi, MQTT, AWS IoT +1 more",
    description: "Connected edge devices, sensor interfacing, low power telemetry protocols, and cloud IoT broker pipelines.",
    projectsCount: 4,
  },
  {
    id: "autocad",
    name: "AutoCAD",
    slug: "autocad",
    track: "Engineering",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["AutoCAD", "Civil 3D", "Revit", "Fusion 360", "SolidWorks"],
    toolsSummary: "AutoCAD, Civil 3D, Revit, Fusion 360 +1 more",
    description: "Precision 2D CAD drafting, 3D parametric structural geometry, architectural schematics, and manufacturing blueprints.",
    projectsCount: 3,
  },
  {
    id: "aws",
    name: "AWS",
    slug: "aws",
    track: "Engineering",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["AWS EC2", "S3", "Lambda", "RDS", "VPC"],
    toolsSummary: "AWS EC2, S3, Lambda, RDS +1 more",
    description: "Cloud architecture, scalable compute networking, serverless functions, database replication, and IAM security controls.",
    projectsCount: 3,
  },
  {
    id: "embedded",
    name: "Embedded Systems",
    slug: "embedded-systems",
    track: "Engineering",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["Microcontrollers", "Embedded C", "RTOS", "PCB design", "IoT interfacing"],
    toolsSummary: "Microcontrollers, Embedded C, RTOS, PCB design +1 more",
    description: "Firmware coding, real time operating systems, microcontroller peripheral buses (SPI, I2C, UART), and PCB testing.",
    projectsCount: 3,
  },
  {
    id: "robotics",
    name: "Robotics",
    slug: "robotics",
    track: "Engineering",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["Robot design", "Arduino", "Python", "ROS", "AI automation"],
    toolsSummary: "Robot design, Arduino, Python, ROS +1 more",
    description: "Autonomous kinematics, PID actuator control, mobile robot navigation using ROS, and computer vision sensing.",
    projectsCount: 3,
  },
  {
    id: "vlsi",
    name: "VLSI",
    slug: "vlsi",
    track: "Engineering",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["Verilog", "Cadence Virtuoso", "ModelSim", "Xilinx Vivado", "Synopsys"],
    toolsSummary: "Verilog, Cadence Virtuoso, ModelSim, Xilinx Vivado +1 more",
    description: "Digital IC RTL synthesis in Verilog, CMOS static timing analysis, FPGA prototyping, and physical layout verification.",
    projectsCount: 3,
  },

  // 4. Security
  {
    id: "cyber",
    name: "Cyber Security and Ethical Hacking",
    slug: "cyber-security-and-ethical-hacking",
    track: "Security",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    popular: true,
    tools: ["Network security", "Penetration testing", "Vulnerability assessment", "Malware analysis", "Incident response"],
    toolsSummary: "Network security, Penetration testing, Vulnerability assessment, Malware analysis +1 more",
    description: "Offensive penetration testing, defensive network security infrastructure, web application vulnerabilities, and cryptography analysis.",
    projectsCount: 3,
  },

  // 5. Business
  {
    id: "dm",
    name: "Digital Marketing",
    slug: "digital-marketing",
    track: "Business",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["Google Analytics", "SEMrush", "HubSpot", "Hootsuite", "Ahrefs", "Meta Ads Manager", "Mailchimp"],
    toolsSummary: "Google Analytics, SEMrush, HubSpot, Hootsuite +3 more",
    description: "Search engine optimization, paid advertising campaign scaling, conversion rate optimization, and multichannel marketing analytics.",
    projectsCount: 3,
  },
  {
    id: "finance",
    name: "Financial Management & Investment Banking",
    slug: "finance",
    track: "Business",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["Bloomberg Terminal", "Microsoft Excel", "QuickBooks", "Tableau", "SAP Financial Accounting", "Morningstar Direct"],
    toolsSummary: "Bloomberg Terminal, Microsoft Excel, QuickBooks, Tableau +2 more",
    description: "Corporate financial statements, discounted cash flow valuation, financial modeling in Excel, and portfolio risk analysis.",
    projectsCount: 3,
  },
  {
    id: "hrm",
    name: "Human Resource Management",
    slug: "human-resource",
    track: "Business",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["SAP SuccessFactors", "Workday", "BambooHR", "ADP Workforce Now", "LinkedIn Talent Solutions", "Zoho People"],
    toolsSummary: "SAP SuccessFactors, Workday, BambooHR, ADP Workforce Now +2 more",
    description: "Strategic talent acquisition, human capital analytics, compensation structures, compliance regulations, and employee relations.",
    projectsCount: 3,
  },

  // 6. Science
  {
    id: "ge",
    name: "Genetic Engineering",
    slug: "genetic-engineering",
    track: "Science",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["SnapGene", "Benchling", "BLAST", "PyMOL", "MATLAB", "Gene Designer"],
    toolsSummary: "SnapGene, Benchling, BLAST, PyMOL +2 more",
    description: "Recombinant DNA protocols, CRISPR Cas9 gene editing, sequence alignment algorithms, and computational molecular biology.",
    projectsCount: 3,
  },
  {
    id: "nano",
    name: "Nanotechnology",
    slug: "nano-technology",
    track: "Science",
    duration: "3 Months",
    liveHours: "40+ hours",
    smartFee: "₹5,999",
    smartFeeNumber: 5999,
    advanceFee: "₹7,999",
    advanceFeeNumber: 7999,
    tools: ["COMSOL Multiphysics", "OriginPro", "MATLAB", "LAMMPS", "VESTA"],
    toolsSummary: "COMSOL Multiphysics, OriginPro, MATLAB, LAMMPS +1 more",
    description: "Nanomaterial synthesis, atomic force microscopy, characterization spectroscopy, and nano electronics device modeling.",
    projectsCount: 3,
  },
];

export const shortPrograms: Program[] = shortRawList.map((s) => ({
  ...s,
  kind: "short",
  href: `/courses/${s.slug}`,
  feeLabel: `From ${s.smartFee}`,
  feeNumber: s.smartFeeNumber,
  image: shortCourseImages[s.slug] || "/img/courses/fullstackdev-course.webp",
  levelLabel: "Certificate",
}));

/** Backward compatible alias for the 22 short programs */
export const programs: Program[] = shortPrograms;

export const diplomaCatalog: Program[] = diplomaMeta.map((d) => ({
  id: `dip-${d.slug}`,
  name: d.name,
  slug: d.slug,
  kind: "diploma",
  href: `/advanced-diploma/${d.slug}`,
  track: d.track,
  domainLabel: "Advanced Diploma",
  duration: d.duration,
  liveHours: d.mode,
  smartFee: d.fee,
  smartFeeNumber: d.feeNumber || 0,
  advanceFee: d.fee,
  advanceFeeNumber: d.feeNumber || 0,
  feeLabel: d.feeNumber ? `From ${d.fee}` : d.fee,
  feeNumber: d.feeNumber || 0,
  popular: ["advanced-diploma-data-analytics", "mern-stack-development", "master-generative-ai-machine-learning"].includes(d.slug),
  tools: d.tools,
  toolsSummary:
    d.tools.length > 4
      ? `${d.tools.slice(0, 4).join(", ")} +${d.tools.length - 4} more`
      : d.tools.join(", "),
  description: d.firstOutcome
    ? `${d.name} (${d.duration}) offered with Manipur International University. ${d.firstOutcome}.`
    : `${d.name} offered with Manipur International University.`,
  projectsCount: 1,
  image: `/img/diplomas/${d.slug}.webp`,
  levelLabel: "Advanced Diploma",
}));

const mapMiuTrack = (cat: string, slug: string): Program["track"] => {
  if (cat === "Health and allied sciences") return "Science";
  if (cat === "Data, AI and robotics") {
    return slug.includes("robotics") || slug.includes("iot") ? "Engineering" : "Data & AI";
  }
  return "Development";
};

const miuImages: Record<string, string> = {
  "medical-imaging-technology": "/img/bvoc/medical-imaging-technology.webp",
  "critical-care-technology": "/img/bvoc/critical-care-technology.webp",
  "dialysis-technology": "/img/bvoc/dialysis-technology.webp",
  "pharmaceutical-chemistry": "/img/bvoc/pharmaceutical-chemistry.webp",
  "it-ites-software-development": "/img/bvoc/it-ites-software-development.webp",
  "web-technologies": "/img/bvoc/web-technologies.webp",
  "information-technology": "/img/bvoc/information-technology.webp",
  "computer-sciences-ites": "/img/bvoc/computer-sciences-ites.webp",
  "data-analytics": "/img/bvoc/data-analytics.webp",
  "machine-learning-ai": "/img/bvoc/machine-learning-ai.webp",
  "robotics-artificial-intelligence": "/img/bvoc/robotics-artificial-intelligence.webp",
  "iot-programming-and-big-data": "/img/bvoc/iot-programming-and-big-data.webp",
};

export const bvocCatalog: Program[] = miuMeta.map((m) => ({
  id: `bvoc-${m.slug}`,
  name: m.name,
  slug: m.slug,
  kind: "bvoc",
  href: `/miu/${m.slug}`,
  track: mapMiuTrack(m.category, m.slug),
  domainLabel: m.category,
  duration: "3 Years (6 Semesters)",
  liveHours: "60% Skills / 40% Edu",
  smartFee: m.fee,
  smartFeeNumber: 180000,
  advanceFee: m.fee,
  advanceFeeNumber: 180000,
  feeLabel: `${m.fee} (3 years)`,
  feeNumber: 180000,
  popular: ["data-analytics", "machine-learning-ai", "medical-imaging-technology"].includes(m.slug),
  tools: m.toolsAndEquipments,
  toolsSummary:
    m.toolsAndEquipments.length > 4
      ? `${m.toolsAndEquipments.slice(0, 4).join(", ")} +${m.toolsAndEquipments.length - 4} more`
      : m.toolsAndEquipments.join(", "),
  description: m.summary,
  projectsCount: 2,
  image: miuImages[m.slug] || "/img/miu/campus.webp",
  levelLabel: "UGC B.Voc Degree",
}));

/** Complete 47-program catalogue: 22 Short + 13 Advanced Diplomas + 12 B.Voc Degrees */
export const allPrograms: Program[] = [
  ...shortPrograms,
  ...diplomaCatalog,
  ...bvocCatalog,
];

export function getProgramsByKind(kind: ProgramKind): Program[] {
  return allPrograms.filter((p) => p.kind === kind);
}

export function getProgramBySlug(slug: string, kind?: ProgramKind): Program | undefined {
  return allPrograms.find((p) => p.slug === slug && (!kind || p.kind === kind));
}

export const trackBadgeColors: Record<
  string,
  { bg: string; text: string; border: string; bar: string; glassBg: string; glassText: string; glassBorder: string }
> = {
  Development: {
    bg: "bg-[#EEF2FA]",
    text: "text-[#2855C5]",
    border: "border-[#DCE4F5]",
    bar: "#2855C5",
    glassBg: "bg-[#EEF2FA]",
    glassText: "text-[#2855C5]",
    glassBorder: "border-[#DCE4F5]",
  },
  "Data & AI": {
    bg: "bg-[#EEF5FA]",
    text: "text-[#101B35]",
    border: "border-[#D9E5F4]",
    bar: "#101B35",
    glassBg: "bg-[#EEF5FA]",
    glassText: "text-[#101B35]",
    glassBorder: "border-[#D9E5F4]",
  },
  Engineering: {
    bg: "bg-[#F6F8FC]",
    text: "text-[#2855C5]",
    border: "border-[#E6EAF1]",
    bar: "#3B6CE0",
    glassBg: "bg-[#F6F8FC]",
    glassText: "text-[#2855C5]",
    glassBorder: "border-[#E6EAF1]",
  },
  Security: {
    bg: "bg-[#ECFDF5]",
    text: "text-[#0F6E4E]",
    border: "border-[#CBEFE1]",
    bar: "#0F6E4E",
    glassBg: "bg-[#ECFDF5]",
    glassText: "text-[#0F6E4E]",
    glassBorder: "border-[#CBEFE1]",
  },
  Business: {
    bg: "bg-[#F3F5FB]",
    text: "text-[#101B35]",
    border: "border-[#E0E6F2]",
    bar: "#4C6296",
    glassBg: "bg-[#F3F5FB]",
    glassText: "text-[#101B35]",
    glassBorder: "border-[#E0E6F2]",
  },
  Science: {
    bg: "bg-[#F0F7FA]",
    text: "text-[#164E63]",
    border: "border-[#D5E9F1]",
    bar: "#164E63",
    glassBg: "bg-[#F0F7FA]",
    glassText: "text-[#164E63]",
    glassBorder: "border-[#D5E9F1]",
  },
};
