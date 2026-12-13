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
      <div className="glass-panel p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-5 relative">
            <MagnifyingGlass
              size={16}
              weight="bold"
              className="text-[#9CB0DE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search B.Voc, NSQF, Data Science, Python..."
              aria-label="Search blog guides"
              className="pl-10 min-h-[48px] bg-[#070D24]/85 border-white/15 text-base sm:text-sm text-white placeholder:text-[#9CB0DE] rounded-xl focus:border-[#38CFEA]"
            />
          </div>
          <div className="md:col-span-7 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={cn(
                  "min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold border transition-colors",
                  selectedCategory === cat.name
                    ? "bg-[#215AEF] text-white border-[#38CFEA]/50 shadow-sm"
                    : "bg-white/[0.05] text-[#C7D4F2] hover:text-white hover:bg-white/[0.1] border-white/12"
                )}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
        <div className="text-xs text-[#9CB0DE] font-medium tabular-nums">
          Showing {filtered.length} of {articles.length} guides
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel p-12 text-center space-y-3">
          <BookOpen size={32} className="mx-auto text-[#38CFEA]" />
          <h2 className="title-3 text-white font-semibold">No matching guides found</h2>
          <p className="body-4 text-[#C7D4F2]">
            Clear your keyword filter or switch category tabs to view all 31 career guides.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="glass-card p-6 hover:border-[#38CFEA]/45 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#2F6BFF]/18 text-[#9EC1FF] border border-[#2F6BFF]/35">
                    {article.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-[#9CB0DE] font-medium">
                    <Clock size={13} weight="bold" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h2 className="title-3 font-semibold text-white mb-2.5 hover:text-[#38CFEA] transition-colors leading-snug">
                  <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                </h2>

                <p className="body-4 text-[#C7D4F2] line-clamp-3 mb-5 prose-justify">
                  {article.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-[11px] text-[#9CB0DE] font-medium">{article.date}</span>
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-xs font-semibold text-[#38CFEA] hover:text-white inline-flex items-center gap-1 min-h-[44px]"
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
