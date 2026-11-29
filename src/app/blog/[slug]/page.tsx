import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogArticles } from "@/data/blog";
import { ClockIcon, ArrowLeftIcon, ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found | Learners Track" };
  return {
    title: `${article.title} | Learners Track Blog`,
    description: article.summary,
  };
}

const detailedContent: Record<
  string,
  {
    intro: string;
    sections: { heading: string; paragraphs: string[]; takeaways?: string[] }[];
  }
> = {
  "bvoc-vs-traditional-degree": {
    intro:
      "For decades, higher education in India prioritized theoretical rote learning over industry applicable software craftsmanship. The Bachelor of Vocation (B.Voc) model, established under the National Skills Qualifications Framework and recognised by the University Grants Commission, represents a fundamental shift toward experiential technical education.",
    sections: [
      {
        heading: "The 60 / 40 practical to theory ratio",
        paragraphs: [
          "Traditional undergraduate degrees dedicate over 80% of classroom hours to theoretical lecture notes and academic papers. In contrast, the B.Voc curriculum reverses this paradigm: 60% of total course credits are awarded through direct hands on lab work, live coding sprints, software deployments, and corporate internships.",
          "Learners master programming languages, database architectures, and cloud deployment pipelines under the guidance of active industry practitioners.",
        ],
        takeaways: [
          "Direct practical immersion from semester one",
          "Continuous project evaluations rather than isolated memory exams",
          "Mentorship led by practicing software architects",
        ],
      },
      {
        heading: "Multiple entry and exit flexibility",
        paragraphs: [
          "Under conventional degree programs, a student who must leave university before final year walks away without any recognized credential. The B.Voc framework removes this vulnerability completely through structured multi tier certifications.",
          "Exiting after Year 1 awards an accredited Diploma. Exiting after Year 2 confers an Advanced Diploma. Completing all three years confers the full Bachelor of Vocation degree from Manipur International University.",
        ],
        takeaways: [
          "Year 1: Diploma (NSQF Level 5)",
          "Year 2: Advanced Diploma (NSQF Level 6)",
          "Year 3: Bachelor of Vocation Degree (NSQF Level 7)",
        ],
      },
    ],
  },
  "full-stack-career-guide": {
    intro:
      "Modern engineering organizations require developers who understand the entire software development lifecycle, from user interface responsiveness to serverless API design and distributed database caching.",
    sections: [
      {
        heading: "Phase 1: Semantic web foundation and dynamic JavaScript",
        paragraphs: [
          "A strong software engineering journey begins with semantic HTML, fluid CSS layout systems, and modern ES6+ JavaScript. Understanding the Document Object Model, asynchronous event loops, and browser rendering engines is essential before adopting high level UI frameworks.",
        ],
        takeaways: [
          "Clean semantic markup and responsive mobile design",
          "Asynchronous JavaScript, promises, and fetch APIs",
          "Git branch management and pull request workflows",
        ],
      },
      {
        heading: "Phase 2: React component architecture and state management",
        paragraphs: [
          "React remains the predominant library for front end engineering in modern tech enterprises. Students learn declarative component lifecycles, custom hooks, context state management, and optimized render cycles.",
        ],
        takeaways: [
          "Reusable component patterns and TypeScript interfaces",
          "State management and form validation patterns",
          "Integration with external RESTful endpoints",
        ],
      },
      {
        heading: "Phase 3: Scalable back end APIs and persistent databases",
        paragraphs: [
          "Building production grade back end services demands mastery of Node.js and Express.js for REST API architecture, paired with document databases like MongoDB for persistent storage, authentication security, and index optimization.",
        ],
        takeaways: [
          "RESTful endpoint routing and JWT token authentication",
          "Database schema modeling, indexing, and aggregation pipelines",
          "Cloud deployment, logging, and environment configuration",
        ],
      },
    ],
  },
  "data-science-working-professionals": {
    intro:
      "Data driven decision making is no longer restricted to research laboratories. Business teams across finance, healthcare, e commerce, and software engineering increasingly seek professionals capable of extracting actionable intelligence from massive datasets.",
    sections: [
      {
        heading: "Step 1: Python data manipulation and visual exploratory analysis",
        paragraphs: [
          "Working professionals often worry about complex mathematical barriers. In reality, modern data science begins with intuitive data preparation: cleaning inconsistent tables, joining disparate feeds, and generating informative charts using Pandas and Tableau.",
        ],
        takeaways: [
          "Structured data manipulation with Pandas and NumPy",
          "Interactive dashboard creation in Tableau and Power BI",
          "Identifying outliers, data gaps, and statistical distributions",
        ],
      },
      {
        heading: "Step 2: Applied machine learning and predictive pipelines",
        paragraphs: [
          "Once data pipelines are clean, algorithms can uncover non obvious trends. We guide learners through regression, classification, clustering, and decision tree models using Scikit Learn, emphasizing business interpretability over black box predictions.",
        ],
        takeaways: [
          "Predictive model training, cross validation, and scoring",
          "Feature engineering for improved model accuracy",
          "Translating algorithmic output into executive presentations",
        ],
      },
    ],
  },
};

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const content = detailedContent[slug] || {
    intro: article.summary,
    sections: [
      {
        heading: "In depth course insights",
        paragraphs: [
          "Learners Track provides mentor led courses designed around practical real world problem solving.",
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-neutral-300 hover:text-white text-xs font-semibold mb-6 transition-colors"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>Back to all articles</span>
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-brand-accent border border-white/20">
              {article.category}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-neutral-300">
              <ClockIcon className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </div>
            <span className="text-neutral-400 text-xs">•</span>
            <span className="text-neutral-300 text-xs">{article.date}</span>
          </div>

          <h1 className="heading-1 leading-tight">{article.title}</h1>
        </div>
      </header>

      <article className="py-16 px-4 sm:px-6 max-w-4xl mx-auto w-full">
        <div className="rounded-2xl bg-surface-light border border-line p-8 sm:p-12 shadow-sm">
          <p className="body-1 text-neutral-800 leading-relaxed font-normal mb-10 pb-8 border-b border-line">
            {content.intro}
          </p>

          <div className="space-y-12">
            {content.sections.map((sec, i) => (
              <section key={i}>
                <h2 className="heading-2 text-brand-navy mb-4">{sec.heading}</h2>
                <div className="space-y-4 body-2 text-neutral-700 leading-relaxed">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {sec.takeaways && (
                  <div className="mt-6 p-6 rounded-xl bg-brand-tint border border-brand-navy/10">
                    <h3 className="caption-2 font-bold uppercase tracking-wider text-brand-navy mb-3">
                      Key practical deliverables
                    </h3>
                    <ul className="space-y-2">
                      {sec.takeaways.map((item, tIdx) => (
                        <li key={tIdx} className="flex items-center gap-2.5 text-sm text-neutral-800 font-medium">
                          <CheckCircleIcon className="w-4 h-4 text-brand-primary flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="caption-2 text-neutral-500 uppercase font-semibold">Author</p>
              <p className="body-2 font-bold text-brand-navy">Learners Track Academic Faculty</p>
            </div>
            <Link href="/book-demo" className="btn-sun text-sm flex items-center gap-2">
              <span>Book a free demo class</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
