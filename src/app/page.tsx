import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ThreePathsSection from "@/components/home/ThreePathsSection";
import FeaturedProgramsSection from "@/components/home/FeaturedProgramsSection";
import UniversityPartnershipSection from "@/components/home/UniversityPartnershipSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import PlansTeaser from "@/components/home/PlansTeaser";
import HomeTrustStrip from "@/components/home/HomeTrustStrip";
import HomeFaqSection from "@/components/home/HomeFaqSection";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/Footer";
import { realTestimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Learners Track | Career Training Institute & UGC Recognised B.Voc Programs",
  description:
    "Industry focused technical cohorts, 13 MIU Advanced Diplomas, and 12 UGC recognised B.Voc degrees with 1 year LMS access and 200+ hiring partners.",
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#101B35]">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* 1. Hero */}
        <Hero />

        {/* 2. Choose your path */}
        <ThreePathsSection />

        {/* 3. Featured programs */}
        <FeaturedProgramsSection />

        {/* 4. MIU partnership */}
        <UniversityPartnershipSection />

        {/* 5. How it works */}
        <HowItWorksSection />

        {/* 6. Plans teaser */}
        <PlansTeaser />

        {/* 7. Trust strip (+ real testimonials when non-empty) */}
        <HomeTrustStrip />

        {realTestimonials.length > 0 && (
          <section
            aria-label="Student testimonials"
            className="py-12 px-4 sm:px-6 bg-white border-t border-[#E5E9F0]"
          >
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {realTestimonials.map((t) => (
                <blockquote
                  key={t.id}
                  className="rounded-xl border border-[#E5E9F0] bg-[#F5F7FB] p-5 space-y-3 text-sm text-[#101B35]"
                >
                  <p>&ldquo;{t.quote}&rdquo;</p>
                  <footer className="text-xs font-semibold text-[#687386]">
                    {t.studentName} · {t.programName}
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* 8. FAQ */}
        <HomeFaqSection />

        {/* 9. Final CTA */}
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}
