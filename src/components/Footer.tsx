"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  EnvelopeSimple,
  WhatsappLogo,
  LinkedinLogo,
  InstagramLogo,
} from "@phosphor-icons/react";
import { submitLead } from "@/lib/submitLead";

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
  const [contactInput, setContactInput] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = contactInput.trim();
    if (!cleaned) {
      setNotice("Enter your email or WhatsApp number first.");
      return;
    }
    submitLead({
      source: "newsletter",
      email: cleaned.includes("@") ? cleaned : undefined,
      phone: !cleaned.includes("@") ? cleaned : undefined,
      message: "Requesting Learners Track batch schedule updates",
    });
    setNotice("Continue on WhatsApp to confirm batch updates.");
    setContactInput("");
  };

  return (
    <footer
      aria-label="Site footer"
      className="bg-[#101B35] text-[#D8E1F0] pt-16 pb-10 px-4 sm:px-6 border-t border-[#1D2B50]"
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        {/* Top Row: Brand Marks on Clean White Pill + Batch Updates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-10 border-b border-white/12">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white">
                <Image
                  src="/brand/logo.png"
                  alt="Learners Track official logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 object-contain"
                />
                <span className="font-semibold text-sm text-[#101B35]">Learners Track</span>
                <span className="w-px h-5 bg-[#E6EAF1]" aria-hidden="true" />
                <Image
                  src="/brand/miu-seal.png"
                  alt="Manipur International University seal"
                  width={26}
                  height={26}
                  className="w-6 h-6 object-contain"
                />
              </div>
              <span className="text-xs text-[#B8C5DF]">
                LT Supercom India Pvt Ltd · UGC Partner of MIU
              </span>
            </div>

            <p className="body-4 text-[#B8C5DF] max-w-md">
              Industry focused education, live mentor led cohorts, and UGC recognised vocational degrees built for practical career progression.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com/company/learnerstrack/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Learners Track on LinkedIn"
                className="w-10 h-10 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors"
              >
                <LinkedinLogo size={18} weight="fill" />
              </a>
              <a
                href="https://www.instagram.com/learnerstrack/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Learners Track on Instagram"
                className="w-10 h-10 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors"
              >
                <InstagramLogo size={18} weight="fill" />
              </a>
              <a
                href="https://wa.me/919646362327"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Learners Track on WhatsApp"
                className="w-10 h-10 rounded-lg bg-white/8 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors"
              >
                <WhatsappLogo size={18} weight="fill" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubscribe}
              className="rounded-2xl bg-[#162344] border border-white/12 p-5 sm:p-6 space-y-3"
            >
              <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#9EB7F5] block">
                Batch schedules &amp; demo alerts
              </span>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Email or WhatsApp number"
                  aria-label="Email or WhatsApp number for updates"
                  className="flex-1 h-12 px-4 rounded-xl bg-[#101B35] border border-white/20 text-base sm:text-sm text-white placeholder:text-[#98A7C4] focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="btn-primary h-12 px-5 text-xs shrink-0 inline-flex items-center justify-center gap-1.5"
                >
                  <WhatsappLogo size={16} weight="fill" />
                  <span>Send on WhatsApp</span>
                </button>
              </div>
              {notice && <p className="text-xs text-[#9EB7F5]">{notice}</p>}
            </form>
          </div>
        </div>

        {/* Navigation Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
          <div className="space-y-2.5">
            <h3 className="text-[11px] uppercase tracking-[0.12em] font-semibold text-white">
              Programs
            </h3>
            <ul className="space-y-2 text-[#B8C5DF]">
              <li><Link href="/courses" className="hover:text-white">All 47 Programs Catalogue</Link></li>
              <li><Link href="/courses/full-stack-web-development" className="hover:text-white">Full Stack Web Development</Link></li>
              <li><Link href="/courses/data-science" className="hover:text-white">Data Science</Link></li>
              <li><Link href="/courses/generative-ai" className="hover:text-white">Generative AI</Link></li>
              <li><Link href="/courses/cyber-security-and-ethical-hacking" className="hover:text-white">Cyber Security &amp; Ethical Hacking</Link></li>
              <li><Link href="/plans" className="hover:text-white">Smart vs Advance Plans</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[11px] uppercase tracking-[0.12em] font-semibold text-white">
              Advanced Diplomas
            </h3>
            <ul className="space-y-2 text-[#B8C5DF]">
              <li><Link href="/advanced-diploma" className="hover:text-white">All 13 Advanced Diplomas</Link></li>
              <li><Link href="/advanced-diploma/advanced-diploma-data-analytics" className="hover:text-white">Diploma in Data Analytics</Link></li>
              <li><Link href="/advanced-diploma/mern-stack-development" className="hover:text-white">MERN Stack Development</Link></li>
              <li><Link href="/advanced-diploma/advanced-diploma-data-science-artificial-intelligence" className="hover:text-white">Data Science &amp; AI Diploma</Link></li>
              <li><Link href="/advanced-diploma/advanced-diploma-cloud-computing-devops" className="hover:text-white">Cloud Computing &amp; DevOps</Link></li>
              <li><Link href="/advanced-diploma/master-generative-ai-machine-learning" className="hover:text-white">Master in Generative AI</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[11px] uppercase tracking-[0.12em] font-semibold text-white">
              B.Voc Degrees
            </h3>
            <ul className="space-y-2 text-[#B8C5DF]">
              <li><Link href="/bvoc" className="hover:text-white">All 12 B.Voc Degrees</Link></li>
              <li><Link href="/miu" className="hover:text-white">MIU University Partnership Hub</Link></li>
              <li><Link href="/miu/medical-imaging-technology" className="hover:text-white">B.Voc Medical Imaging Technology</Link></li>
              <li><Link href="/miu/it-ites-software-development" className="hover:text-white">B.Voc Software Development</Link></li>
              <li><Link href="/miu/data-analytics" className="hover:text-white">B.Voc Data Analytics</Link></li>
              <li><Link href="/miu/robotics-artificial-intelligence" className="hover:text-white">B.Voc Robotics &amp; AI</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-[11px] uppercase tracking-[0.12em] font-semibold text-white">
              Institute
            </h3>
            <ul className="space-y-2 text-[#B8C5DF]">
              <li><Link href="/about" className="hover:text-white">About Learners Track</Link></li>
              <li><Link href="/jobs" className="hover:text-white">Jobs &amp; Hiring Partners</Link></li>
              <li><Link href="/blog" className="hover:text-white">31 Career Guides (Blog)</Link></li>
              <li><Link href="/collaborations" className="hover:text-white">College MOUs &amp; Collaborations</Link></li>
              <li><Link href="/mentors" className="hover:text-white">Mentors</Link></li>
              <li><Link href="/verify" className="hover:text-white">Verify Certificate</Link></li>
              <li><Link href="/career-advisor" className="hover:text-white">Track Advisor FAQ</Link></li>
              <li><Link href="/student" className="hover:text-white">Student LMS Portal</Link></li>
              <li><Link href="/refer" className="hover:text-white">Refer a Peer</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        {/* Offices & 13 Locations */}
        <div className="pt-8 border-t border-white/12 grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs">
          <div className="lg:col-span-4 space-y-2">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9EB7F5] flex items-center gap-1.5">
              <MapPin size={14} weight="bold" />
              <span>India Corporate HQ (Hyderabad)</span>
            </span>
            <p className="text-[#D8E1F0] leading-relaxed">
              Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills, Hyderabad, Telangana 500082
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-white tabular-nums">
              <a href="tel:+919646362327" className="inline-flex items-center gap-1.5 hover:text-[#9EB7F5]">
                <Phone size={13} weight="bold" />
                <span>+91 9646362327</span>
              </a>
              <a href="mailto:support@learnerstrack.com" className="inline-flex items-center gap-1.5 hover:text-[#9EB7F5]">
                <EnvelopeSimple size={13} weight="bold" />
                <span>support@learnerstrack.com</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9EB7F5] flex items-center gap-1.5">
              <MapPin size={14} weight="bold" />
              <span>USA Office (New Jersey)</span>
            </span>
            <p className="text-[#D8E1F0] leading-relaxed">
              231 Hackensack Plank Road, Weehawken, New Jersey 07086, USA
            </p>
            <a href="tel:+15184164622" className="inline-flex items-center gap-1.5 pt-1 text-white hover:text-[#9EB7F5] tabular-nums">
              <Phone size={13} weight="bold" />
              <span>+1 518-416-4622</span>
            </a>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#9EB7F5]">
                13 Study Locations
              </span>
              <Link href="/locations" className="text-[#B8C5DF] hover:text-white">
                Directory →
              </Link>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cityList.map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/${city.slug}`}
                  className="px-2.5 py-1 rounded-md bg-white/8 border border-white/12 text-[#D8E1F0] hover:text-white hover:border-white/30 transition-colors"
                >
                  {city.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/12 text-xs text-[#B8C5DF]">
          <p>© {new Date().getFullYear()} Learners Track · LT Supercom India Pvt Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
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
