"use client";

import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

const blogPosts = [
  {
    title: "How to crack your first tech role in under 6 months",
    excerpt: "A practical guide on balancing live cohort sessions, building verified capstone repositories, and standing out to hiring managers.",
    readTime: "5 min read",
    category: "Career Roadmap",
    date: "November 2026",
    slug: "crack-first-tech-role",
  },
  {
    title: "The rising market demand for NSQF aligned B.Voc degrees",
    excerpt: "Why leading employers value the 60% skills and 40% education vocational framework over outdated theoretical degrees.",
    readTime: "6 min read",
    category: "Industry Insights",
    date: "October 2026",
    slug: "market-demand-bvoc-degrees",
  },
  {
    title: "Full Stack Development versus Generative AI: Which track to pick?",
    excerpt: "Detailed breakdown of entry salary bands, required mathematical foundation, and long term promotion trajectories.",
    readTime: "7 min read",
    category: "Curriculum Guide",
    date: "September 2026",
    slug: "full-stack-vs-generative-ai",
  },
];

export default function EditorialBlog() {
  return (
    <section aria-label="Latest educational articles and career playbooks" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <span className="caption-3 uppercase tracking-wider text-brand-cyan font-mono block mb-2">
            Insights and playbooks
          </span>
          <h2 className="heading-2 text-white">
            Latest career articles
          </h2>
        </div>

        <Link
          href="/blog"
          className="button-sm bg-[#181818] hover:bg-[#272727] text-white border border-[#272727] rounded-xl shrink-0 gap-2 font-medium"
        >
          <span>View all articles</span>
          <ArrowRightIcon className="w-3.5 h-3.5 text-brand-cyan" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group rounded-2xl bg-[#181818] border border-[#272727] p-7 hover:bg-[#1F1F1F] hover:border-[#313131] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="caption-4 font-mono text-brand-cyan uppercase">
                  {post.category}
                </span>
                <span className="caption-5 text-neutral-500">{post.readTime}</span>
              </div>

              <h3 className="title-3 text-white group-hover:text-brand-cyan transition-colors mb-3 leading-snug">
                {post.title}
              </h3>

              <p className="body-4 text-neutral-400 line-clamp-3 text-pretty">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#272727] flex items-center justify-between text-xs text-neutral-500">
              <span>{post.date}</span>
              <span className="text-brand-cyan font-medium group-hover:translate-x-1 transition-transform">
                Read article →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
