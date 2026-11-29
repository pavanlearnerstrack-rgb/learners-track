import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQAccordion from "@/components/FAQAccordion";
import { CheckCircleIcon, ArrowRightIcon } from "@/components/Icons";

const admissionSteps = [
  { step: "01", title: "Select program and review syllabus", desc: "Choose from our 22 career programs across 6 tracks or explore 12 B.Voc degree specialisations." },
  { step: "02", title: "Attend free 45 minute demo class", desc: "Experience our live interactive mentor led teaching and discuss prerequisites directly." },
  { step: "03", title: "Profile counselling and format selection", desc: "Meet with an advisor to choose between Smart Learning or Advance Learning with placement support." },
  { step: "04", title: "Seat reservation and cohort onboarding", desc: "Complete registration with flexible EMI options and gain immediate 1 year LMS dashboard access." },
];

export default function AdmissionsPage() {
  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      <section className="bg-[#0A1540] text-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Admissions</span>
          </nav>

          <span className="caption-3 uppercase font-bold text-[#FFD400] tracking-wider block mb-2">
            Admissions and enrollment
          </span>
          <h1 className="heading-1 hero-text-gradient mb-4">
            How to join Learners Track
          </h1>
          <p className="body-2 text-[#E6E9F5] max-w-2xl text-pretty">
            Simple 4 step admission process designed for students, fresh graduates, and working professionals across India.
          </p>

          <div className="pt-6">
            <Link href="/book-demo" className="button-lg btn-sun">
              Book a free demo class
            </Link>
          </div>
        </div>
      </section>

      {/* Admission Steps */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <h2 className="heading-2 text-[#0A1540] text-center mb-12">
          Admissions roadmap
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {admissionSteps.map((s) => (
            <div key={s.step} className="p-6 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] shadow-sm">
              <span className="w-10 h-10 rounded-xl bg-[#0A1540] text-[#FFD400] font-mono font-bold flex items-center justify-center text-sm mb-4">
                {s.step}
              </span>
              <h3 className="title-4 font-bold text-[#0A1540] mb-2">{s.title}</h3>
              <p className="body-4 text-[#555F80]">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Full FAQ Anchor */}
        <div id="faq" className="pt-8">
          <FAQAccordion />
        </div>
      </section>

      <Footer />
    </main>
  );
}
