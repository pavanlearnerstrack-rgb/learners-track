import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogArticles } from "@/data/blog";
import BlogCatalogClient from "@/components/blog/BlogCatalogClient";

export const metadata: Metadata = {
  title: "Career Guides, B.Voc Insights & Course Roadmaps (31 Articles) | Learners Track",
  description:
    "Read 31 practical career guides, UGC recognised B.Voc degree explainers, NSQF frameworks, and technical course roadmaps from Learners Track.",
};

export default function BlogIndexPage() {
  return (
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#CAD2E8] flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Blog &amp; career guides</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-accent text-xs font-bold">
            <BookOpen size={15} weight="bold" />
            <span>31 Verified Career Guides &amp; Playbooks</span>
          </div>

          <h1 className="heading-1 hero-text-gradient font-bold max-w-3xl">
            Career guides and course roadmaps
          </h1>

          <p className="body-2 text-[#E6EAF5] max-w-2xl prose-justify">
            Practical guides covering UGC recognised B.Voc degrees, Manipur International University Advanced Diplomas, NSQF levels, and technical career transitions.
          </p>
        </div>
      </header>

      <section aria-label="Blog catalog" className="py-12 px-4 sm:px-6 max-w-7xl mx-auto w-full flex-1">
        <BlogCatalogClient articles={blogArticles} />
      </section>

      <Footer />
    </main>
  );
}
