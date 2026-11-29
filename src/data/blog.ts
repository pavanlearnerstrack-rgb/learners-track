export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  date: string;
  track: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "bvoc-vs-traditional-degree",
    title: "B.Voc vs traditional university degrees: Why skills first education wins",
    summary:
      "A complete breakdown of the 60% skills and 40% general education model, UGC recognition, multiple exit ladders, and how vocational degrees accelerate corporate employability.",
    category: "Vocational Degrees",
    readTime: "6 min read",
    date: "November 2026",
    track: "MIU Partnership",
  },
  {
    slug: "full-stack-career-guide",
    title: "Full Stack Web Development roadmap: From core syntax to production architecture",
    summary:
      "A structured technical walkthrough detailing HTML, CSS, JavaScript, React components, Node.js REST APIs, and database modeling required for junior to mid level engineering roles.",
    category: "Software Development",
    readTime: "8 min read",
    date: "November 2026",
    track: "Development",
  },
  {
    slug: "data-science-working-professionals",
    title: "Data Science and Artificial Intelligence: Practical skills for working professionals",
    summary:
      "How non technical analysts and engineers transition into data roles through hands on Python data manipulation, exploratory Tableau dashboards, and machine learning models.",
    category: "Data & AI",
    readTime: "7 min read",
    date: "November 2026",
    track: "Data & AI",
  },
];
