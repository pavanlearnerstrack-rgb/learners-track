import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, PhoneCall, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { blogArticles } from "@/data/blog";
import { safeJsonLd } from "@/lib/safeJsonLd";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const originalFaqs = [
  {
    q: "Who are Learners Track programs for?",
    a: "Students, fresh graduates and working professionals who want practical, job ready skills with guided career support. No prior experience is needed for most programs; the counselling team checks the right starting point with you.",
  },
  {
    q: "Is there a free demo class?",
    a: "Yes. Every program has a free live demo class with a mentor. Book a slot on the Book a demo page and you get instant WhatsApp or email confirmation.",
  },
  {
    q: "How much do the programs cost?",
    a: "Each course page shows the Smart Learning and Advance Learning fee for that program, for example Data Science is ₹6,999 (Smart) or ₹8,999 (Advance). EMI support is available through the counselling team.",
  },
  {
    q: "What is the difference between Smart Learning and Advance Learning?",
    a: "Smart Learning includes mentored sessions, LMS access for a year, capstone project support, three industry verified certificates, mock interviews, resume and LinkedIn help and soft skill training. Advance Learning adds live interactive sessions, recordings, study material, 100% placement support with three guaranteed interviews and lifetime community access.",
  },
  {
    q: "Do I get placement support?",
    a: "Yes. Every program includes resume building, LinkedIn strategy, mock interviews and soft skill sessions, and the placement team works with 200+ hiring partners. The Advance Learning plan includes three guaranteed interviews.",
  },
  {
    q: "What are the B.Voc programs with Manipur International University?",
    a: "Three year undergraduate degrees (six semesters) from Manipur International University, a UGC recognised university, with 60% skills training and 40% general education. You can exit with a Diploma after year one, an Advanced Diploma after year two or the B.Voc degree after year three.",
  },
  {
    q: "Are the certificates verifiable?",
    a: "Yes. Completion certificates carry a unique roll number that employers can review via our verification portal, and degree transcripts follow Manipur International University verification standards.",
  },
];

export default function HomeBlogAndFAQSection() {
  const featuredSlugs = [
    "short-term-certificate-courses-online-list",
    "how-to-choose-the-right-course-for-your-career",
    "upskilling-courses-for-working-professionals",
  ];
  const latestPosts = featuredSlugs
    .map((s) => blogArticles.find((b) => b.slug === s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: originalFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section
      aria-label="Career guides and frequently asked questions"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-surface-subtle border-b border-line"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Blog 3 Latest Posts */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-2">
                Career guides and roadmaps
              </span>
              <h2 className="heading-2 text-brand-navy">
                Practical reading for your next step
              </h2>
            </div>
            <Link
              href="/blog"
              className="btn-navy min-h-[44px] px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2 self-start sm:self-auto"
            >
              <span>Visit the blog (31 guides)</span>
              <ArrowRight size={14} weight="bold" className="text-brand-accent" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="p-6 rounded-2xl bg-white border border-line hover:border-brand-primary/50 shadow-xs flex flex-col justify-between gap-4 transition-colors group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-brand-primary">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen size={13} weight="bold" />
                      <span>{post.category}</span>
                    </span>
                    <span className="text-slate">{post.date}</span>
                  </div>
                  <h3 className="title-4 font-bold text-brand-navy group-hover:text-brand-primary transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="body-4 text-slate leading-relaxed prose-justify line-clamp-3">
                    {post.summary}
                  </p>
                </div>
                <span className="text-xs font-bold text-brand-primary inline-flex items-center gap-1">
                  <span>Read guide</span>
                  <ArrowRight size={12} weight="bold" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Original 7 FAQs */}
        <div className="pt-8 border-t border-line max-w-4xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block">
              Questions, answered
            </span>
            <h2 className="heading-2 text-brand-navy">
              Frequently asked questions
            </h2>
            <p className="text-xs sm:text-sm text-slate">
              Still unsure? Call{" "}
              <a href="tel:+919646362327" className="font-bold text-brand-primary hover:underline inline-flex items-center gap-1">
                <PhoneCall size={13} weight="bold" />
                <span>+91 9646362327</span>
              </a>{" "}
              or write to{" "}
              <a href="mailto:support@learnerstrack.com" className="font-bold text-brand-primary hover:underline inline-flex items-center gap-1">
                <EnvelopeSimple size={13} weight="bold" />
                <span>support@learnerstrack.com</span>
              </a>
              . Review our full{" "}
              <Link href="/refund-policy" className="font-bold text-brand-navy underline">
                refund policy
              </Link>{" "}
              anytime.
            </p>
          </div>

          <Accordion defaultValue={[0]} className="space-y-3">
            {originalFaqs.map((item, idx) => (
              <AccordionItem
                key={item.q}
                value={idx}
                className="rounded-2xl bg-white border border-line px-5"
              >
                <AccordionTrigger className="py-5 text-sm sm:text-base font-bold text-brand-navy hover:text-brand-primary hover:no-underline text-left">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 pt-1 text-xs sm:text-sm text-slate leading-relaxed border-t border-line prose-justify">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
