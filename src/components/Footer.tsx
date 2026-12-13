"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  EnvelopeSimple,
  Phone,
  MapPin,
  WhatsappLogo,
  LinkedinLogo,
  InstagramLogo,
  ArrowRight,
} from "@phosphor-icons/react";
import { getLeadLinks } from "@/lib/submitLead";

const programColumnLinks = [
  { name: "All 47 Programs Catalogue", href: "/courses" },
  { name: "Full Stack Web Development", href: "/courses/full-stack-web-development" },
  { name: "Data Science", href: "/courses/data-science" },
  { name: "Generative AI", href: "/courses/generative-ai" },
  { name: "Cyber Security & Ethical Hacking", href: "/courses/cyber-security-and-ethical-hacking" },
  { name: "Smart vs Advance Plans", href: "/plans" },
];

const diplomaColumnLinks = [
  { name: "All 13 Advanced Diplomas", href: "/advanced-diploma" },
  { name: "Diploma in Data Analytics", href: "/advanced-diploma/advanced-diploma-data-analytics" },
  { name: "MERN Stack Development", href: "/advanced-diploma/mern-stack-development" },
  { name: "Data Science & AI Diploma", href: "/advanced-diploma/advanced-diploma-data-science-artificial-intelligence" },
  { name: "Cloud Computing & DevOps", href: "/advanced-diploma/advanced-diploma-cloud-computing-devops" },
  { name: "Master in Generative AI", href: "/advanced-diploma/master-generative-ai-machine-learning" },
];

const bvocColumnLinks = [
  { name: "All 12 B.Voc Degrees", href: "/bvoc" },
  { name: "MIU University Partnership Hub", href: "/miu" },
  { name: "B.Voc Medical Imaging Technology", href: "/miu/medical-imaging-technology" },
  { name: "B.Voc Software Development", href: "/miu/it-ites-software-development" },
  { name: "B.Voc Data Analytics", href: "/miu/data-analytics" },
  { name: "B.Voc Robotics & AI", href: "/miu/robotics-artificial-intelligence" },
];

const instituteColumnLinks = [
  { name: "About Learners Track", href: "/about" },
  { name: "Jobs & Hiring Partners", href: "/jobs" },
  { name: "31 Career Guides (Blog)", href: "/blog" },
  { name: "College MOUs & Collaborations", href: "/collaborations" },
  { name: "Mentors", href: "/mentors" },
  { name: "Verify Certificate", href: "/verify" },
  { name: "Track Advisor FAQ", href: "/career-advisor" },
  { name: "Student LMS Portal", href: "/student" },
  { name: "Refer a Peer", href: "/refer" },
  { name: "Contact Us", href: "/contact" },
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
  { name: "Delhi NCR", slug: "delhi-ncr" },
  { name: "Kolkata", slug: "kolkata" },
  { name: "New Jersey", slug: "new-jersey" },
  { name: "Imphal", slug: "imphal" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    const links = getLeadLinks({
      source: "newsletter",
      email: cleaned,
      message: "Please add me to Learners Track batch updates and syllabus alerts.",
    });
    window.open(links.whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <footer
      aria-label="Site footer"
      className="relative bg-[#040816] border-t border-white/[0.1] text-[#D4DFF7] pt-16 pb-10 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Row: Brand Lockup & Updates Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/[0.1] items-start">
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/brand/logo.png"
                alt="Learners Track logo"
                width={38}
                height={38}
                className="w-9 h-9 object-contain"
              />
              <div>
                <span className="text-base font-semibold text-white tracking-tight block">
                  Learners Track
                </span>
                <span className="text-[11px] text-[#94A3C4]">
                  LT Supercom India Pvt Ltd · UGC Partner of MIU
                </span>
              </div>
            </Link>
            <p className="text-sm text-[#94A3C4] leading-relaxed max-w-sm">
              Industry focused technical programs, Advanced Diplomas, and UGC recognised B.Voc degrees designed for direct career progression.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/company/learners-track"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Learners Track on LinkedIn"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-[#38CFEA]/45 text-white transition-colors"
              >
                <LinkedinLogo size={18} weight="bold" />
              </a>
              <a
                href="https://www.instagram.com/learnerstrack"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Learners Track on Instagram"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-[#38CFEA]/45 text-white transition-colors"
              >
                <InstagramLogo size={18} weight="bold" />
              </a>
              <a
                href="https://wa.me/919646362327"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Learners Track"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-[#10B981]/50 text-[#6EE7B7] transition-colors"
              >
                <WhatsappLogo size={18} weight="fill" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 glass-panel p-5 sm:p-6">
            <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#38CFEA] block mb-1.5">
              Syllabus &amp; Cohort Updates
            </span>
            <p className="text-sm text-[#D4DFF7] mb-3">
              Receive upcoming demo slot reminders (11:00, 15:00, 18:00, 20:00 IST) directly via WhatsApp.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for batch updates"
                className="flex-1 min-h-[44px] px-3.5 rounded-xl bg-white/[0.07] border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[#94A3C4] focus:outline-none focus:border-[#38CFEA]"
              />
              <button
                type="submit"
                className="btn-electric min-h-[44px] px-5 text-xs inline-flex items-center justify-center gap-2 shrink-0"
              >
                <span>Send on WhatsApp</span>
                <ArrowRight size={13} weight="bold" />
              </button>
            </form>
            {emailError && <p className="text-xs text-red-400 mt-1.5">{emailError}</p>}
          </div>
        </div>

        {/* Four Link Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-12 border-b border-white/[0.1]">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-4">
              Programs
            </h2>
            <ul className="space-y-2.5 text-xs text-[#94A3C4]">
              {programColumnLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#38CFEA] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-4">
              Advanced diplomas
            </h2>
            <ul className="space-y-2.5 text-xs text-[#94A3C4]">
              {diplomaColumnLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#38CFEA] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-4">
              B.Voc degrees
            </h2>
            <ul className="space-y-2.5 text-xs text-[#94A3C4]">
              {bvocColumnLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#38CFEA] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-white mb-4">
              Institute
            </h2>
            <ul className="space-y-2.5 text-xs text-[#94A3C4]">
              {instituteColumnLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-[#38CFEA] transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Both Corporate Offices + 13 Regional Cities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 border-b border-white/[0.1] text-xs">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#38CFEA] flex items-center gap-1.5">
              <MapPin size={14} weight="bold" />
              <span>India Corporate HQ (Hyderabad)</span>
            </span>
            <p className="text-[#D4DFF7] leading-relaxed">
              Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills, Hyderabad, Telangana 500082
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-white tabular-nums">
              <a href="tel:+919646362327" className="inline-flex items-center gap-1.5 hover:text-[#38CFEA]">
                <Phone size={13} weight="bold" />
                <span>+91 9646362327</span>
              </a>
              <a href="mailto:support@learnerstrack.com" className="inline-flex items-center gap-1.5 hover:text-[#38CFEA]">
                <EnvelopeSimple size={13} weight="bold" />
                <span>support@learnerstrack.com</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#38CFEA] flex items-center gap-1.5">
              <MapPin size={14} weight="bold" />
              <span>USA Office (New Jersey)</span>
            </span>
            <p className="text-[#D4DFF7] leading-relaxed">
              231 Hackensack Plank Road, Weehawken, New Jersey 07086, USA
            </p>
            <a href="tel:+15184164622" className="inline-flex items-center gap-1.5 pt-1 font-mono text-white hover:text-[#38CFEA] tabular-nums">
              <Phone size={13} weight="bold" />
              <span>+1 518-416-4622</span>
            </a>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#38CFEA]">
                13 Study Locations
              </span>
              <Link href="/locations" className="text-[#94A3C4] hover:text-white">
                Directory →
              </Link>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cityList.map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/${city.slug}`}
                  className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[#B6C3E0] hover:text-white hover:border-[#38CFEA]/40 transition-colors"
                >
                  {city.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Large Soft Wordmark */}
        <div
          aria-hidden="true"
          className="pt-8 pb-6 text-center select-none pointer-events-none"
        >
          <p className="text-[clamp(2.25rem,9vw,7.5rem)] font-semibold tracking-[-0.045em] leading-none text-[#52679D]">
            LEARNERS TRACK
          </p>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-xs text-[#94A3C4]">
          <p>© {new Date().getFullYear()} Learners Track · LT Supercom India Pvt Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms and conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-white">
              Refund policy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
