import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircleIcon, SparkleIcon } from "@/components/Icons";

const mentorPillars = [
  { title: "Senior industry practitioners", desc: "Every mentor brings active workplace experience in software architecture, cloud, or data science." },
  { title: "Live code debugging", desc: "Screen sharing and real time problem solving during scheduled cohort sessions, never passive pre recorded lectures alone." },
  { title: "1 on 1 career mentorship", desc: "Dedicated guidance on resume tuning, mock technical interview screening, and LinkedIn positioning." },
];

export default function MentorsPage() {
  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      <section className="bg-[#0A1540] text-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Mentors</span>
          </nav>
          <span className="caption-3 uppercase font-bold text-[#FFD400] tracking-wider block mb-2">
            Faculty & instruction
          </span>
          <h1 className="heading-1 hero-text-gradient mb-4">
            Learn from industry practitioners
          </h1>
          <p className="body-2 text-[#E6E9F5] max-w-2xl text-pretty">
            Our instructors do not just teach syntax; they share architectural insights, workplace workflows, and production best practices.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {mentorPillars.map((m) => (
            <div key={m.title} className="p-8 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] shadow-sm">
              <h3 className="title-3 font-bold text-[#0A1540] mb-3">{m.title}</h3>
              <p className="body-4 text-[#555F80]">{m.desc}</p>
            </div>
          ))}
        </div>

        <div className="p-10 rounded-3xl bg-[#0A1540] text-white text-center max-w-3xl mx-auto">
          <h2 className="title-1 font-bold text-white mb-3">Experience our teaching in a free demo class</h2>
          <p className="body-3 text-[#E6E9F5] mb-6">
            Meet a senior instructor, ask technical questions, and see the interactive code lab in action.
          </p>
          <Link href="/book-demo" className="button-lg btn-sun font-bold">
            Book free demo class
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
