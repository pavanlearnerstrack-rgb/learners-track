"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, Clock, MagnifyingGlass } from "@phosphor-icons/react";
import type { BlogArticle } from "@/data/blog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Props {
  articles: BlogArticle[];
}

export default function BlogCatalogClient({ articles }: Props) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of articles) {
      counts.set(a.category, (counts.get(a.category) || 0) + 1);
    }
    return [
      { name: "All", count: articles.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedCategory !== "All" && a.category !== selectedCategory) return false;
      if (
        q &&
        !a.title.toLowerCase().includes(q) &&
        !a.summary.toLowerCase().includes(q) &&
        !a.category.toLowerCase().includes(q) &&
        !a.track.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [articles, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-line shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <MagnifyingGlass
              size={16}
              weight="bold"
              className="text-slate absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search B.Voc, NSQF, Data Science, Python..."
              aria-label="Search blog guides"
              className="pl-10 min-h-[44px] bg-surface-subtle border-line text-base sm:text-sm text-brand-navy rounded-xl"
            />
          </div>
          <div className="md:col-span-7 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  "min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors",
                  selectedCategory === cat.name
                    ? "bg-brand-navy text-white border-brand-navy"
                    : "bg-surface-subtle text-slate hover:text-brand-navy border-line"
                )}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
        <div className="text-xs text-slate font-medium tabular-nums">
          Showing {filtered.length} of {articles.length} guides
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 rounded-2xl bg-white border border-line text-center space-y-3">
          <BookOpen size={32} className="mx-auto text-brand-primary" />
          <h2 className="title-3 text-brand-navy">No matching guides found</h2>
          <p className="body-4 text-slate">
            Clear your keyword filter or switch category tabs to view all 31 career guides.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="rounded-2xl bg-white border border-line p-6 shadow-xs hover:border-brand-primary/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-tint text-brand-navy border border-brand-primary/15">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-slate font-medium">
                    <Clock size={13} weight="bold" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h2 className="title-3 font-bold text-brand-navy mb-2.5 hover:text-brand-primary transition-colors leading-snug">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="body-4 text-slate line-clamp-3 mb-5 prose-justify">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between">
                <span className="text-[11px] text-slate font-medium">{article.date}</span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1 min-h-[36px]"
                >
                  <span>Read article</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
