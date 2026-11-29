import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpenIcon, ArrowRightIcon, ClockIcon } from "@/components/Icons";
import { blogArticles } from "@/data/blog";

export const metadata = {
  title: "Career Guides, Curriculum Insights, and Industry Updates | Learners Track",
  description:
    "Read comprehensive engineering guides, vocational education breakdowns, and curriculum tutorials from the Learners Track mentor faculty.",
};

export default function BlogIndexPage() {
  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Blog and insights</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4 text-brand-accent text-xs font-semibold">
            <BookOpenIcon className="w-4 h-4" />
            <span>Learners Track Knowledge Base</span>
          </div>
          <h1 className="heading-1 max-w-3xl">
            Technical guides and vocational career playbooks
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            In depth analysis, technology career roadmaps, and educational updates authored by our mentor faculty in Hyderabad.
          </p>
        </div>
      </header>

      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogArticles.map((article) => (
            <article
              key={article.slug}
              className="rounded-2xl bg-surface-light border border-line p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-tint text-brand-navy border border-brand-navy/10">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                    <ClockIcon className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h2 className="heading-3 text-brand-navy mb-3 hover:text-brand-primary transition-colors">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="body-3 text-neutral-600 line-clamp-3 mb-6">
                  {article.summary}
                </p>
              </div>

              <div className="pt-6 border-t border-line flex items-center justify-between">
                <span className="caption-3 text-neutral-500 font-medium">{article.date}</span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-xs font-semibold text-brand-primary hover:underline flex items-center gap-1"
                >
                  <span>Read article</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
