import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogArticles } from "@/data/blog";
import BlogCatalogClient from "@/components/blog/BlogCatalogClient";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Career Guides, B.Voc Insights & Course Roadmaps (31 Articles) | Learners Track",
  description:
    "Read 31 practical career guides, UGC recognised B.Voc degree explainers, NSQF frameworks, and technical course roadmaps from Learners Track.",
};

export default function BlogIndexPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-7xl mx-auto space-y-5 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#9CB0DE] flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Blog and career guides</span>
          </nav>

          <EyebrowTag>
            <BookOpen size={14} weight="bold" className="mr-1.5" />
            <span>31 Verified Career Guides &amp; Playbooks</span>
          </EyebrowTag>

          <h1 className="heading-1 font-semibold max-w-3xl text-balance">
            Career guides and <span className="hero-text-gradient">course roadmaps</span>
          </h1>

          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
            Practical guides covering UGC recognised B.Voc degrees, Manipur International University Advanced Diplomas, NSQF levels, and technical career transitions.
          </p>
        </div>
      </header>

      <section aria-label="Blog catalog" className="py-14 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full flex-1">
        <BlogCatalogClient articles={blogArticles} />
      </section>

      <Footer />
    </main>
  );
}
