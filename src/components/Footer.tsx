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

const shortProgramLinks = [
  { name: "Full Stack Web Development", href: "/courses/full-stack-web-development" },
  { name: "Data Science", href: "/courses/data-science" },
  { name: "Generative AI", href: "/courses/generative-ai" },
  { name: "Power BI", href: "/courses/power-bi" },
  { name: "Cyber Security & Ethical Hacking", href: "/courses/cyber-security-and-ethical-hacking" },
  { name: "AWS Cloud", href: "/courses/aws" },
];

const diplomaAndDegreeLinks = [
  { name: "Advanced Diplomas Hub (13)", href: "/advanced-diploma" },
  { name: "MERN Stack Development", href: "/advanced-diploma/mern-stack-development" },
  { name: "Data Science & AI Diploma", href: "/advanced-diploma/advanced-diploma-data-science-artificial-intelligence" },
  { name: "B.Voc Degrees with MIU (12)", href: "/miu" },
  { name: "B.Voc Medical Imaging", href: "/miu/medical-imaging-technology" },
  { name: "B.Voc Robotics & AI", href: "/miu/robotics-artificial-intelligence" },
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
      message: "Please add me to Learners Track batch alerts and career updates.",
    });
    window.open(links.whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <footer
      aria-label="Site footer"
      className="bg-brand-navy border-t border-surface-dark-border text-[#E6E9F5] pt-14 pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-surface-dark-border">
          {/* Column 1: Brand + Updates */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/brand/logo.png"
                alt="Learners Track logo"
                width={38}
                height={38}
                className="w-9 h-9 object-contain"
              />
              <div>
                <span className="text-base font-bold text-white tracking-tight block">
                  Learners Track
                </span>
                <span className="text-[11px] text-[#A8B3D6]">
                  LT Supercom India Pvt Ltd
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#CAD2E8] leading-relaxed max-w-sm">
              Future ready career training institute offering 22 short programs, 13 Advanced Diplomas, and 12 UGC recognised B.Voc degrees in partnership with Manipur International University.
            </p>

            {/* WhatsApp/Email Interim Batch Alerts */}
            <div className="space-y-2 pt-1">
              <span className="text-[11px] uppercase tracking-wider text-brand-accent font-bold block">
                Batch alerts and syllabus updates
              </span>
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-sm" noValidate>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email for batch alerts"
                  className="flex-1 min-h-[44px] bg-surface-dark-card border border-surface-dark-border rounded-xl px-3.5 text-base sm:text-xs text-white placeholder-[#8F9BC0] focus:outline-none focus:border-brand-accent"
                />
                <button
                  type="submit"
                  className="btn-sun min-h-[44px] px-4 text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0"
                >
                  <WhatsappLogo size={15} weight="fill" />
                  <span>Send on WhatsApp</span>
                </button>
              </form>
              {emailError && <p className="text-xs text-rose-300">{emailError}</p>}
              <p className="text-[11px] text-[#98A4C9]">
                Or write directly to{" "}
                <a
                  href="mailto:support@learnerstrack.com"
                  className="text-white underline hover:text-brand-accent"
                >
                  support@learnerstrack.com
                </a>
              </p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.linkedin.com/company/learners-track"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Learners Track on LinkedIn"
                className="w-11 h-11 rounded-xl bg-surface-dark-card border border-surface-dark-border flex items-center justify-center text-white hover:border-brand-accent hover:text-brand-accent transition-colors"
              >
                <LinkedinLogo size={20} weight="regular" />
              </a>
              <a
                href="https://www.instagram.com/learnerstrack"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Learners Track on Instagram"
                className="w-11 h-11 rounded-xl bg-surface-dark-card border border-surface-dark-border flex items-center justify-center text-white hover:border-brand-accent hover:text-brand-accent transition-colors"
              >
                <InstagramLogo size={20} weight="regular" />
              </a>
            </div>
          </div>

          {/* Column 2: Three Program Groups */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-accent block mb-3">
                Short Programs (22)
              </span>
              <ul className="space-y-2 text-xs text-[#CAD2E8]">
                {shortProgramLinks.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="hover:text-white transition-colors inline-block py-0.5">
                      {c.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/courses"
                    className="text-brand-accent font-semibold hover:underline inline-flex items-center gap-1 pt-1"
                  >
                    <span>Browse all 47 programs</span>
                    <ArrowRight size={12} weight="bold" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pt-2 border-t border-surface-dark-border/60">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-accent block mb-3">
                Diplomas &amp; B.Voc Degrees
              </span>
              <ul className="space-y-2 text-xs text-[#CAD2E8]">
                {diplomaAndDegreeLinks.map((d) => (
                  <li key={d.href}>
                    <Link href={d.href} className="hover:text-white transition-colors inline-block py-0.5">
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Institute & Support */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-accent block mb-3">
              Institute
            </span>
            <ul className="space-y-2 text-xs text-[#CAD2E8]">
              <li><Link href="/plans" className="hover:text-white transition-colors inline-block py-0.5">Smart vs Advance Plans</Link></li>
              <li><Link href="/book-demo" className="hover:text-white transition-colors inline-block py-0.5">Book Free Demo</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors inline-block py-0.5">About Learners Track</Link></li>
              <li><Link href="/mentors" className="hover:text-white transition-colors inline-block py-0.5">Mentors &amp; Faculty</Link></li>
              <li><Link href="/jobs" className="hover:text-white transition-colors inline-block py-0.5">Jobs &amp; Placements</Link></li>
              <li><Link href="/collaborations" className="hover:text-white transition-colors inline-block py-0.5">College MOUs</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors inline-block py-0.5">Career Blog (31)</Link></li>
              <li><Link href="/career-advisor" className="hover:text-white transition-colors inline-block py-0.5">Career Guide (FAQ)</Link></li>
              <li><Link href="/verify" className="hover:text-white transition-colors inline-block py-0.5">Verify Certificate</Link></li>
              <li><Link href="/refer" className="hover:text-white transition-colors inline-block py-0.5">Refer a Peer</Link></li>
              <li><Link href="/student" className="hover:text-white transition-colors inline-block py-0.5">Student Portal</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors inline-block py-0.5">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 4: Campus & Corporate Offices */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-accent block mb-3">
              Offices &amp; Contact
            </span>
            <div className="space-y-3 text-xs text-[#CAD2E8]">
              <div className="p-4 rounded-2xl bg-surface-dark-card border border-surface-dark-border space-y-1.5">
                <div className="flex items-center gap-1.5 text-white font-bold">
                  <MapPin size={14} weight="fill" className="text-brand-accent shrink-0" />
                  <span>India Corporate Office</span>
                </div>
                <p className="leading-relaxed">
                  Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills, Hyderabad 500082
                </p>
                <a
                  href="tel:+919646362327"
                  className="inline-flex items-center gap-1.5 text-brand-accent font-mono font-semibold hover:underline pt-1"
                >
                  <Phone size={13} weight="bold" />
                  <span>+91 9646362327</span>
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-surface-dark-card border border-surface-dark-border space-y-1.5">
                <div className="flex items-center gap-1.5 text-white font-bold">
                  <MapPin size={14} weight="fill" className="text-brand-accent shrink-0" />
                  <span>USA Office</span>
                </div>
                <p className="leading-relaxed">
                  231 Hackensack Plank Road, Weehawken, New Jersey 07086
                </p>
                <a
                  href="tel:+15184164622"
                  className="inline-flex items-center gap-1.5 text-brand-accent font-mono font-semibold hover:underline pt-1"
                >
                  <Phone size={13} weight="bold" />
                  <span>+1 518-416-4622</span>
                </a>
                <div className="pt-0.5">
                  <a
                    href="mailto:support@learnerstrack.com"
                    className="inline-flex items-center gap-1.5 text-white hover:text-brand-accent transition-colors"
                  >
                    <EnvelopeSimple size={13} weight="bold" />
                    <span>support@learnerstrack.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 13 Locations Directory */}
        <div className="py-6 border-b border-surface-dark-border flex flex-wrap items-center gap-2 text-xs">
          <Link
            href="/locations"
            className="text-[11px] uppercase font-bold text-brand-accent mr-1 hover:underline"
          >
            Locations (13):
          </Link>
          {cityList.map((city) => (
            <Link
              key={city.slug}
              href={`/locations/${city.slug}`}
              className="px-2.5 py-1.5 rounded-lg bg-surface-dark-card hover:bg-brand-primary border border-surface-dark-border text-[#CAD2E8] hover:text-white transition-colors"
            >
              {city.name}
            </Link>
          ))}
        </div>

        {/* Bottom Legal + Sitemap */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8B3D6]">
          <p>© 2026 Learners Track (LT Supercom India Pvt Ltd). All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors py-1">
              Privacy policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors py-1">
              Terms and conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors py-1">
              Refund policy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors py-1">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
