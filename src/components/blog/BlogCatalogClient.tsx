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
      <div className="editorial-card p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <MagnifyingGlass
              size={16}
              weight="bold"
              className="text-[#596579] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search B.Voc, NSQF, Data Science, Python..."
              aria-label="Search blog guides"
              className="pl-10 min-h-[46px] bg-[#F6F8FC] border-[#D8DFEC] text-base sm:text-sm text-[#101B35] placeholder:text-[#596579] rounded-xl focus:border-[#2855C5]"
            />
          </div>
          <div className="md:col-span-7 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  "min-h-[42px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors",
                  selectedCategory === cat.name
                    ? "bg-[#101B35] text-white border-[#101B35]"
                    : "bg-[#F6F8FC] text-[#596579] hover:text-[#101B35] border-[#E6EAF1]"
                )}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
        <div className="text-xs text-[#596579] font-medium tabular-nums">
          Showing {filtered.length} of {articles.length} guides
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="editorial-card p-12 text-center space-y-3">
          <BookOpen size={32} className="mx-auto text-[#2855C5]" />
          <h2 className="title-3 text-[#101B35]">No matching guides found</h2>
          <p className="body-4 text-[#596579]">
            Clear your keyword filter or switch category tabs to view all 31 career guides.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="editorial-card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#EEF2FA] text-[#2855C5]">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-[#596579] font-medium">
                    <Clock size={13} weight="bold" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h2 className="title-3 text-[#101B35] mb-2.5 hover:text-[#2855C5] transition-colors leading-snug">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="body-4 text-[#596579] line-clamp-3 mb-5">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6EAF1] flex items-center justify-between">
                <span className="text-[11px] text-[#596579] font-medium">{article.date}</span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1 min-h-[36px]"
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
