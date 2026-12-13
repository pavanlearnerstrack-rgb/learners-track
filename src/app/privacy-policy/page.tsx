import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PaperPanel, EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Privacy Policy | Learners Track",
  description: "Privacy notice for Learners Track (LT Supercom India Pvt Ltd).",
};

export default function PrivacyPolicyPage() {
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
            <span className="text-[#38CFEA] font-semibold">Privacy policy</span>
          </nav>
          <EyebrowTag>Legal notice</EyebrowTag>
          <h1 className="heading-1 font-semibold">Privacy policy</h1>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto w-full flex-1">
        <PaperPanel className="space-y-6 text-sm text-[#2B3759] leading-relaxed">
          <p className="prose-justify">
            Welcome, and thank you for your interest in LEARNERS TRACK Privacy Policy by LT SUPERCOM INDIA PVT LTD (referred to as LEARNERS TRACK, Company, we, us or our in this privacy policy). This privacy notice explains how we collect and use your personal information when you visit our company website, interact with us for various services, or provide your personal information to contact us or access our services where personal information is processed.
          </p>

          <h2 className="title-3 font-semibold text-[#070D24] pt-4">Objective of privacy notice</h2>
          <p className="prose-justify">
            This Notice applies to personal data collected through your use of any websites managed by LEARNERS TRACK and any services provided by us, as well as through interactions with our activities on social platforms. It also covers all communications between you and the company, whether written or oral, such as email or phone.
          </p>

          <h2 className="title-3 font-semibold text-[#070D24] pt-4">Data controller</h2>
          <p className="prose-justify">
            LEARNERS TRACK LT SUPERCOM INDIA PVT LTD is the data controller responsible for your personal data concerning the Service. For questions about this privacy Notice or to exercise your legal rights, please contact us at:
          </p>
          <p className="font-mono font-semibold text-[#070D24]">
            Email:{" "}
            <a href="mailto:support@learnerstrack.com" className="text-[#215AEF] underline">
              support@learnerstrack.com
            </a>
          </p>
          <p className="prose-justify">
            Requests or concerns will be addressed and responded to within 30 days after verifying the authenticity of the request.
          </p>
        </PaperPanel>
      </section>

      <Footer />
    </main>
  );
}
