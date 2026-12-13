import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { GraduationCap, VideoCamera, FolderOpen, WhatsappLogo, EnvelopeSimple, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Student Portal & LMS Access | Learners Track",
  description:
    "Access information for the Learners Track Learning Management System (LMS), 1 year session recordings, assignments, and academic support.",
};

export default function StudentPortalPage() {
  const lmsUrl = process.env.NEXT_PUBLIC_LMS_URL;
  const isDev = process.env.NODE_ENV !== "production";

  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-5xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#596579] flex items-center gap-2">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Student portal</span>
          </nav>
          <EyebrowTag>
            <GraduationCap size={14} weight="bold" />
            <span>Learning Management System (LMS)</span>
          </EyebrowTag>
          <h1 className="heading-1 text-[#101B35] max-w-2xl">
            Student portal and 1 year LMS access
          </h1>
          <p className="body-2 text-[#596579] max-w-2xl">
            Enrolled learners receive personal LMS access credentials upon cohort onboarding for recorded session archives, capstone briefs, and study material.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 editorial-card p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2855C5] block">
              LMS Portal Access
            </span>
            <h2 className="heading-3 text-[#101B35]">Sign in to your student dashboard</h2>
            <p className="body-4 text-[#596579]">
              Use the cohort invitation link emailed at admission to access live session links, recorded video archives, and assignment submissions.
            </p>
          </div>

          {lmsUrl ? (
            <a
              href={lmsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-[48px] px-6 py-3 text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Open LMS Portal</span>
              <ArrowRight size={16} weight="bold" />
            </a>
          ) : (
            <div className="p-5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] space-y-3">
              <p className="text-xs font-semibold text-[#101B35]">
                Direct LMS link configuration{" "}
                {isDev && (
                  <code className="px-1.5 py-0.5 rounded bg-white border border-[#E6EAF1] font-mono text-[11px] text-[#2855C5]">
                    {"{{lms_url}}"}
                  </code>
                )}
              </p>
              <p className="text-xs text-[#596579]">
                If you misplaced your cohort portal link or need batch login help, contact our student support team directly on WhatsApp or email.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20need%20help%20accessing%20my%20Student%20LMS%20portal."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary min-h-[44px] px-4 py-2 text-xs font-semibold inline-flex items-center gap-2"
                >
                  <WhatsappLogo size={16} weight="fill" />
                  <span>Request LMS link on WhatsApp</span>
                </a>
                <a
                  href="mailto:support@learnerstrack.com?subject=Student%20LMS%20Portal%20Help"
                  className="btn-secondary min-h-[44px] px-4 py-2 text-xs font-semibold inline-flex items-center gap-2"
                >
                  <EnvelopeSimple size={15} weight="bold" className="text-[#2855C5]" />
                  <span>support@learnerstrack.com</span>
                </a>
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-4">
          <div className="editorial-card p-6 space-y-4">
            <h3 className="title-4 text-[#101B35]">Included in your 1 year LMS access</h3>
            <ul className="space-y-3 text-xs text-[#596579]">
              <li className="flex items-start gap-2.5">
                <VideoCamera size={17} weight="bold" className="text-[#2855C5] shrink-0 mt-0.5" />
                <span>Recorded session archives for revision throughout your cohort and beyond (Advance plan downloads).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FolderOpen size={17} weight="bold" className="text-[#2855C5] shrink-0 mt-0.5" />
                <span>Capstone briefs, tool environment guides, and mentor project feedback notes.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <GraduationCap size={17} weight="bold" className="text-[#2855C5] shrink-0 mt-0.5" />
                <span>Certificate issuance status and placement preparation resources.</span>
              </li>
            </ul>
          </div>
        </aside>
      </section>

      <Footer />
    </main>
  );
}
