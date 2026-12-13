import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock, ArrowLeft, ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogArticles } from "@/data/blog";
import { safeJsonLd } from "@/lib/safeJsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found | Learners Track" };
  return {
    title: `${article.title} | Learners Track Blog`,
    description: article.summary,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedPosts = blogArticles
    .filter((a) => a.slug !== article.slug && (a.category === article.category || true))
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    datePublished: article.date,
    author: {
      "@type": "Organization",
      name: "Learners Track",
    },
    publisher: {
      "@type": "Organization",
      name: "Learners Track",
      url: "https://www.learnerstrack.com",
    },
  };

  return (
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-4xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#CAD2E8] flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold truncate max-w-[220px] sm:max-w-none">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="px-3 py-1 rounded-full font-bold bg-white/10 text-brand-accent border border-white/20">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#E6EAF5]">
              <Clock size={14} weight="bold" />
              <span>{article.readTime}</span>
            </span>
            <span className="text-white/40">·</span>
            <span className="text-[#CAD2E8]">{article.date}</span>
          </div>

          <h1 className="heading-1 font-bold leading-tight text-white">
            {article.title}
          </h1>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#CAD2E8] hover:text-white text-xs font-semibold pt-2 min-h-[36px]"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>Back to all 31 career guides</span>
          </Link>
        </div>
      </header>

      <article className="py-12 px-4 sm:px-6 max-w-4xl mx-auto w-full space-y-12">
        <div className="rounded-2xl bg-white border border-line p-6 sm:p-10 shadow-xs space-y-6">
          <p className="body-1 text-brand-navy font-medium leading-relaxed pb-6 border-b border-line prose-justify">
            {article.summary}
          </p>

          <div className="space-y-5">
            {article.blocks.map((block, idx) => {
              if (block.type === "h2") {
                return (
                  <h2 key={idx} className="heading-3 font-bold text-brand-navy pt-4">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3 key={idx} className="title-3 font-bold text-brand-primary pt-2">
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "list" && block.items) {
                return (
                  <ul key={idx} className="space-y-2.5 pl-1">
                    {block.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2.5 text-sm text-brand-navy">
                        <CheckCircle size={16} weight="fill" className="text-[#0F7B57] shrink-0 mt-0.5" />
                        <span className="leading-relaxed prose-justify">{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="body-3 text-slate leading-relaxed prose-justify">
                  {block.text}
                </p>
              );
            })}
          </div>

          <div className="mt-10 pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase font-bold text-slate block">
                Published by
              </span>
              <strong className="text-sm font-bold text-brand-navy">
                Learners Track Academic Faculty · Hyderabad
              </strong>
            </div>
            <Link
              href="/book-demo"
              className="btn-sun min-h-[44px] px-5 py-3 text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <span>Book a free demo class</span>
              <ArrowRight size={14} weight="bold" className="text-brand-navy" />
            </Link>
          </div>
        </div>

        {/* Related Articles */}
        <div className="space-y-5">
          <h2 className="heading-3 text-brand-navy">More career guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="p-5 rounded-2xl bg-white border border-line hover:border-brand-primary/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-brand-primary block">
                    {rel.category}
                  </span>
                  <h3 className="title-4 font-bold text-brand-navy line-clamp-2">
                    {rel.title}
                  </h3>
                </div>
                <span className="text-xs font-bold text-brand-primary inline-flex items-center gap-1">
                  <span>Read guide</span>
                  <ArrowRight size={12} weight="bold" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
