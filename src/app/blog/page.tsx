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
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#596579] flex items-center gap-2">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Blog and career guides</span>
          </nav>

          <EyebrowTag>
            <BookOpen size={14} weight="bold" />
            <span>31 Verified Career Guides &amp; Playbooks</span>
          </EyebrowTag>

          <h1 className="heading-1 text-[#101B35] max-w-3xl">
            Career guides and course roadmaps
          </h1>

          <p className="body-2 text-[#596579] max-w-2xl">
            Practical guides covering UGC recognised B.Voc degrees, Manipur International University Advanced Diplomas, NSQF levels, and technical career transitions.
          </p>
        </div>
      </header>

      <section aria-label="Blog catalog" className="py-12 sm:py-16 px-4 sm:px-6 max-w-[1200px] mx-auto w-full flex-1">
        <BlogCatalogClient articles={blogArticles} />
      </section>

      <Footer />
    </main>
  );
}
