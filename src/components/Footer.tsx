"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircleIcon } from "./Icons";

const popularCourses = [
  { name: "Full Stack Web Development", href: "/courses/full-stack-web-development" },
  { name: "Data Science", href: "/courses/data-science" },
  { name: "Generative AI", href: "/courses/generative-ai" },
  { name: "Cyber Security and Ethical Hacking", href: "/courses/cyber-security-and-ethical-hacking" },
  { name: "AWS Cloud Architecture", href: "/courses/aws" },
  { name: "Power BI Analytics", href: "/courses/power-bi" },
];

const cityList = [
  { name: "Hyderabad", slug: "hyderabad" },
  { name: "Secunderabad", slug: "secunderabad" },
  { name: "Warangal", slug: "warangal" },
  { name: "Vijayawada", slug: "vijayawada" },
  { name: "Visakhapatnam", slug: "visakhapatnam" },
  { name: "Bengaluru", slug: "bengaluru" },
  { name: "Chennai", slug: "chennai" },
  { name: "Pune", slug: "pune" },
  { name: "Mumbai", slug: "mumbai" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer aria-label="Site footer" className="bg-[#0A1540] border-t border-[#1C2B72] text-[#E6E9F5] pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#1C2B72]">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src="/brand/logo.png"
                alt="Learners Track"
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
              />
              <span className="text-base font-bold text-white tracking-tight">
                Learners Track
              </span>
            </Link>

            <p className="body-4 text-[#A8B3D6] text-pretty max-w-sm">
              Future ready career training institute. Practical mentor led programs in technology, engineering, science and business, with placement support from day one.
            </p>

            {/* Newsletter */}
            <div className="pt-2">
              <span className="caption-3 uppercase tracking-wider text-[#FFD400] font-bold block mb-2">
                Career tips and batch alerts, twice a month
              </span>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-300 font-semibold">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                  <span>Thank you for subscribing</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="flex-1 bg-[#111C4E] border border-[#1C2B72] rounded-xl px-3 py-2 text-xs text-white placeholder-[#7885AB] focus:outline-none focus:border-[#FFD400]"
                  />
                  <button
                    type="submit"
                    className="button-sm btn-sun text-xs shrink-0 font-bold"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Programs Column */}
          <div className="lg:col-span-2 space-y-3">
            <span className="title-5 text-white font-bold block">Programs</span>
            <ul className="space-y-2 text-xs text-[#A8B3D6]">
              {popularCourses.map((c) => (
                <li key={c.name}>
                  <Link href={c.href} className="hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link href="/courses" className="text-[#FFD400] hover:underline font-semibold">
                  View all 22 programs →
                </Link>
              </li>
            </ul>
          </div>

          {/* Institute Column */}
          <div className="lg:col-span-2 space-y-3">
            <span className="title-5 text-white font-bold block">Institute</span>
            <ul className="space-y-2 text-xs text-[#A8B3D6]">
              <li>
                <Link href="/miu" className="hover:text-white transition-colors">
                  B.Voc Degrees with MIU
                </Link>
              </li>
              <li>
                <Link href="/plans" className="hover:text-white transition-colors">
                  Smart vs Advance Plans
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-white transition-colors">
                  Admissions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Institute
                </Link>
              </li>
              <li>
                <Link href="/mentors" className="hover:text-white transition-colors">
                  Mentors & Faculty
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="hover:text-white transition-colors">
                  Jobs Board
                </Link>
              </li>
              <li>
                <Link href="/collaborations" className="hover:text-white transition-colors">
                  College MOUs
                </Link>
              </li>
              <li>
                <Link href="/verify" className="hover:text-white transition-colors">
                  Verify Certificate
                </Link>
              </li>
            </ul>
          </div>

          {/* Offices Column */}
          <div className="lg:col-span-4 space-y-3">
            <span className="title-5 text-white font-bold block">Campus Offices</span>
            <div className="space-y-2.5 text-xs text-[#A8B3D6]">
              <div className="p-3 rounded-xl bg-[#111C4E] border border-[#1C2B72]">
                <strong className="text-white block">India Corporate Office</strong>
                <p className="mt-0.5">Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills, Hyderabad, Telangana 500082</p>
                <p className="text-[#FFD400] font-mono mt-1 font-semibold">Phone: +91 9646362327</p>
              </div>

              <div className="p-3 rounded-xl bg-[#111C4E] border border-[#1C2B72]">
                <strong className="text-white block">USA Office</strong>
                <p className="mt-0.5">231 Hackensack Plank Road, Weehawken, New Jersey, 07086</p>
                <p className="text-[#E6E9F5] mt-0.5">support@learnerstrack.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cities Directory Bar */}
        <div className="py-6 border-b border-[#1C2B72] flex flex-wrap items-center gap-2 text-xs">
          <span className="caption-4 uppercase font-bold text-[#FFD400] mr-2">Locations:</span>
          {cityList.map((city) => (
            <Link
              key={city.slug}
              href={`/locations/${city.slug}`}
              className="px-2.5 py-1 rounded-lg bg-[#111C4E] hover:bg-[#1C2B72] border border-[#1C2B72] text-[#A8B3D6] hover:text-white transition-colors"
            >
              {city.name}
            </Link>
          ))}
        </div>

        {/* Legal & Copyright */}
        <div className="pt-6 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8B3D6]">
          <p>© 2026 Learners Track (LT Supercom India Pvt Ltd). All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund policy
            </Link>
          </div>
        </div>

        {/* Large Wordmark Footer Reveal */}
        <div className="pt-6 border-t border-[#1C2B72]/60 select-none text-center">
          <span className="font-extrabold tracking-widest text-4xl sm:text-6xl md:text-8xl text-white/5 uppercase block">
            LEARNERS TRACK
          </span>
        </div>
      </div>
    </footer>
  );
}
