import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { GraduationCap, VideoCamera, FolderOpen, WhatsappLogo, EnvelopeSimple, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Student Portal & LMS Access | Learners Track",
  description:
    "Access information for the Learners Track Learning Management System (LMS), 1 year session recordings, assignments, and academic support.",
};

export default function StudentPortalPage() {
  const lmsUrl = process.env.NEXT_PUBLIC_LMS_URL;
  const isDev = process.env.NODE_ENV !== "production";

  return (
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-5xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#CAD2E8] flex items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Student portal</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-accent text-xs font-bold">
            <GraduationCap size={16} weight="bold" />
            <span>Learning Management System (LMS)</span>
          </div>
          <h1 className="heading-1 hero-text-gradient font-bold max-w-2xl">
            Student portal &amp; 1 year LMS access
          </h1>
          <p className="body-2 text-[#E6EAF5] max-w-2xl prose-justify">
            Enrolled learners receive personal LMS access credentials upon cohort onboarding for recorded session archives, capstone briefs, and study material.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-line shadow-xs space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block">
              LMS Portal Access
            </span>
            <h2 className="heading-3 text-brand-navy">Sign in to your student dashboard</h2>
            <p className="body-4 text-slate prose-justify">
              Use the cohort invitation link emailed at admission to access live session links, recorded video archives, and assignment submissions.
            </p>
          </div>

          {lmsUrl ? (
            <a
              href={lmsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sun min-h-[48px] px-6 py-3 text-sm font-bold inline-flex items-center gap-2"
            >
              <span>Open LMS Portal</span>
              <ArrowRight size={16} weight="bold" />
            </a>
          ) : (
            <div className="p-5 rounded-xl bg-brand-tint border border-brand-primary/20 space-y-3">
              <p className="text-xs font-bold text-brand-navy">
                Direct LMS link configuration{" "}
                {isDev && (
                  <code className="px-1.5 py-0.5 rounded bg-white border border-line font-mono text-[11px] text-brand-primary">
                    {"{{lms_url}}"}
                  </code>
                )}
              </p>
              <p className="text-xs text-slate prose-justify">
                If you misplaced your cohort portal link or need batch login help, contact our student support team directly on WhatsApp or email.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20need%20help%20accessing%20my%20Student%20LMS%20portal."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sun min-h-[44px] px-4 py-2 text-xs font-bold inline-flex items-center gap-2"
                >
                  <WhatsappLogo size={16} weight="fill" />
                  <span>Request LMS link on WhatsApp</span>
                </a>
                <a
                  href="mailto:support@learnerstrack.com?subject=Student%20LMS%20Portal%20Help"
                  className="btn-navy min-h-[44px] px-4 py-2 text-xs font-bold inline-flex items-center gap-2"
                >
                  <EnvelopeSimple size={15} weight="bold" />
                  <span>support@learnerstrack.com</span>
                </a>
              </div>
            </div>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-white border border-line space-y-4">
            <h3 className="title-4 font-bold text-brand-navy">Included in your 1 year LMS access</h3>
            <ul className="space-y-3 text-xs text-slate">
              <li className="flex items-start gap-2.5">
                <VideoCamera size={17} weight="bold" className="text-brand-primary shrink-0 mt-0.5" />
                <span>Recorded session archives for revision throughout your cohort and beyond (Advance plan downloads).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FolderOpen size={17} weight="bold" className="text-brand-primary shrink-0 mt-0.5" />
                <span>Capstone briefs, tool environment guides, and mentor project feedback notes.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <GraduationCap size={17} weight="bold" className="text-brand-primary shrink-0 mt-0.5" />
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
