import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBandSection from "@/components/home/StatsBandSection";
import ThreePathsSection from "@/components/home/ThreePathsSection";
import FeaturedProgramsSection from "@/components/home/FeaturedProgramsSection";
import AlumniWorkAtSection from "@/components/home/AlumniWorkAtSection";
import PartnersWeWorkWithSection from "@/components/home/PartnersWeWorkWithSection";
import UniversityPartnershipSection from "@/components/home/UniversityPartnershipSection";
import LearningExperienceSection from "@/components/home/LearningExperienceSection";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/Footer";
import { realTestimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Learners Track | Career Training Institute & UGC Recognised B.Voc Programs",
  description:
    "Industry-focused technical cohorts, 13 MIU Advanced Diplomas, and 12 UGC-recognised B.Voc degrees with 1 year LMS access and 200+ hiring partners.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#040816] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#2F6BFF] focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. Hero with 3D Digital Globe */}
        <Hero />

        {/* 2. Brand Trust */}
        <StatsBandSection />

        {/* 3. Explore Learning Pathways */}
        <ThreePathsSection />

        {/* 4. Featured Programs (4 Flagship Cards + Explore All Programs) */}
        <FeaturedProgramsSection />

        {/* 5. Our Alumni Work At */}
        <AlumniWorkAtSection />

        {/* 6. Partners We Work With */}
        <PartnersWeWorkWithSection />

        {/* 7. MIU University Partnership */}
        <UniversityPartnershipSection />

        {/* 8. Learning Experience */}
        <LearningExperienceSection />

        {/* 9. Student Testimonials (rendered only when genuine testimonials exist) */}
        {realTestimonials.length > 0 && (
          <section
            aria-label="Student testimonials"
            className="py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] border-b border-white/10"
          >
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {realTestimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="luxury-glass rounded-2xl p-6 space-y-4 text-sm text-[#DCE6F8]"
                >
                  <p className="leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  <footer className="text-xs font-semibold text-white">
                    {t.studentName} · {t.programName}
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* 10. Final CTA */}
        <FinalCTA />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
