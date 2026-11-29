"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "./Icons";

const popularPrograms = [
  { name: "Full Stack Web Development", href: "/courses/full-stack-web-development" },
  { name: "Data Science with AI", href: "/courses/data-science" },
  { name: "Generative AI Engineering", href: "/courses/generative-ai" },
  { name: "Cyber Security and Ethical Hacking", href: "/courses/cyber-security-and-ethical-hacking" },
  { name: "Back End Web Development", href: "/courses/back-end-web-development" },
  { name: "Cloud Architecture on AWS", href: "/courses/aws" },
];

const cityLocations = [
  "Hyderabad",
  "Secunderabad",
  "Warangal",
  "Vijayawada",
  "Visakhapatnam",
  "Bengaluru",
  "Chennai",
  "Pune",
  "Mumbai",
];

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer aria-label="Site footer" className="bg-[#000000] border-t border-[#272727] pt-20 pb-12 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#272727]">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand-deep border border-brand-accent/40 flex items-center justify-center font-bold text-white text-base shadow-sm">
                LT
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                Learners Track
              </span>
            </Link>
            <p className="body-4 text-neutral-400 text-pretty max-w-sm">
              Future ready career training institute providing live mentor led education and UGC recognised B.Voc degree programs with placement support from day one.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium block mb-2">
                Subscribe to tech career updates
              </span>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
                  <CheckCircleIcon className="w-4 h-4" />
                  <span>Thank you for subscribing</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="flex-1 bg-[#181818] border border-[#272727] rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-brand-accent"
                  />
                  <button
                    type="submit"
                    className="button-sm bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl text-xs font-medium shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <span className="title-5 text-white block">Programs</span>
            <ul className="space-y-2 text-xs">
              {popularPrograms.map((p) => (
                <li key={p.name}>
                  <Link href={p.href} className="hover:text-white transition-colors">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <span className="title-5 text-white block">Institute</span>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="#bvoc-story" className="hover:text-white transition-colors">
                  B.Voc Degree with MIU
                </Link>
              </li>
              <li>
                <Link href="/verify" className="hover:text-white transition-colors">
                  Verify Certificate
                </Link>
              </li>
              <li>
                <Link href="/collaborations" className="hover:text-white transition-colors">
                  College Collaborations
                </Link>
              </li>
              <li>
                <Link href="/career-advisor" className="hover:text-white transition-colors">
                  AI Career Advisor
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="hover:text-white transition-colors">
                  Jobs Board
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Latest Blog Posts
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Locations Column */}
          <div className="lg:col-span-4 space-y-4">
            <span className="title-5 text-white block">Campus & Office Locations</span>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-[#181818] border border-[#272727]">
                <strong className="text-white block mb-0.5">India Corporate Office</strong>
                <p className="text-neutral-400">Banjara Hills, Hyderabad, Telangana, India</p>
                <p className="text-brand-cyan mt-1 font-mono">Phone: +91 9646362327</p>
              </div>

              <div className="p-3 rounded-xl bg-[#181818] border border-[#272727]">
                <strong className="text-white block mb-0.5">USA International Office</strong>
                <p className="text-neutral-400">Weehawken, New Jersey, United States</p>
                <p className="text-neutral-400 mt-1">support@learnerstrack.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cities Bar */}
        <div className="py-8 border-b border-[#272727]">
          <span className="caption-4 font-mono uppercase text-neutral-500 block mb-3">
            Learner communities across key regions
          </span>
          <div className="flex flex-wrap gap-2 text-xs text-neutral-400">
            {cityLocations.map((city) => (
              <span
                key={city}
                className="px-2.5 py-1 rounded-lg bg-[#181818] border border-[#272727]"
              >
                {city}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 Learners Track. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/refund" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
