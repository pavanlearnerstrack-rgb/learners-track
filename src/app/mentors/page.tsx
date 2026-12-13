import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Mentors & Faculty | Learners Track",
  description:
    "Learn from senior engineering, cloud, data science, and security practitioners through live mentor led cohorts at Learners Track.",
};

const mentorPillars = [
  {
    step: "01",
    title: "Senior industry practitioners",
    desc: "Every mentor brings active workplace experience in software architecture, cloud, or data science.",
  },
  {
    step: "02",
    title: "Live code debugging",
    desc: "Screen sharing and real time problem solving during scheduled cohort sessions, never passive pre recorded lectures alone.",
  },
  {
    step: "03",
    title: "1 on 1 career mentorship",
    desc: "Dedicated guidance on resume tuning, mock technical interview screening, and LinkedIn positioning.",
  },
];

export default function MentorsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <nav className="flex items-center gap-2 text-xs text-[#596579]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Mentors</span>
          </nav>
          <EyebrowTag>Faculty &amp; instruction</EyebrowTag>
          <h1 className="heading-1 text-[#101B35] max-w-3xl">
            Learn from industry practitioners
          </h1>
          <p className="body-2 text-[#596579] max-w-2xl">
            Our instructors do not just teach syntax; they share architectural insights, workplace workflows, and production best practices.
          </p>
        </div>
      </header>

      <section className="py-14 sm:py-16 px-4 sm:px-6 max-w-[1200px] mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {mentorPillars.map((m) => (
            <div key={m.title} className="editorial-card p-8 space-y-3">
              <span className="text-lg font-bold text-[#2855C5] block">{m.step}</span>
              <h2 className="title-3 text-[#101B35]">{m.title}</h2>
              <p className="body-4 text-[#596579]">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#101B35] text-white p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-5">
          <h2 className="title-1 text-white">Experience our teaching in a free demo class</h2>
          <p className="body-3 text-[#D8E1F0]">
            Meet a senior instructor, ask technical questions, and see the interactive code lab in action.
          </p>
          <Link href="/book-demo" className="btn-primary min-h-[48px] px-6 py-3 text-xs font-semibold inline-flex items-center gap-2">
            <span>Book free demo class</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
