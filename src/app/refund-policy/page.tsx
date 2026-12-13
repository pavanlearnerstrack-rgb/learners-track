import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PaperPanel, EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Refund Policy | Learners Track",
  description: "Refund policy for Learners Track training programs and courses.",
};

export default function RefundPolicyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-12 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <nav className="flex items-center gap-2 text-xs text-[#9CB0DE]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Refund policy</span>
          </nav>
          <EyebrowTag>Legal notice</EyebrowTag>
          <h1 className="heading-1 font-semibold">Refund policy</h1>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto w-full flex-1">
        <PaperPanel className="space-y-5 text-sm text-[#2B3759] leading-relaxed">
          <h2 className="title-2 font-semibold text-[#070D24]">Our refund policy for the program</h2>
          <p className="prose-justify">
            Thank you for choosing LEARNERS TRACK for your online learning journey. Please be aware that our courses are non refundable as they involve digital content and services. Once enrolled, all purchases are considered final.
          </p>
          <p className="prose-justify">
            We strongly advise reviewing course details thoroughly to ensure they align with your needs before making a commitment. If you have any questions or concerns about our no refund policy, please reach out to us at{" "}
            <a href="mailto:support@learnerstrack.com" className="text-[#215AEF] font-semibold underline">
              support@learnerstrack.com
            </a>
            .
          </p>
          <p className="prose-justify">
            Our dedicated team is ready to help with any queries you may have.
          </p>
        </PaperPanel>
      </section>

      <Footer />
    </main>
  );
}
