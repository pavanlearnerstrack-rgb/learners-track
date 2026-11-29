"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { UsersIcon, CheckCircleIcon, ArrowRightIcon, SparkleIcon } from "@/components/Icons";

export default function ReferPage() {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://www.learnerstrack.com/book-demo?ref=LT-ALUMNI";

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Refer a peer</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4 text-brand-accent text-xs font-semibold">
            <UsersIcon className="w-4 h-4" />
            <span>Learners Track Peer Referral Program</span>
          </div>
          <h1 className="heading-1 max-w-3xl">
            Empower a colleague or peer and unlock learning grants
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            Introduce friends, classmates, or colleagues to our mentor led technical certifications and receive course fee concessions on both accounts.
          </p>
        </div>
      </header>

      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-8 rounded-2xl bg-surface-light border border-line shadow-sm">
            <span className="font-mono text-2xl font-bold text-brand-primary block mb-3">01</span>
            <h3 className="heading-3 text-brand-navy mb-2">Share your link</h3>
            <p className="body-3 text-neutral-600">
              Send your personal invitation code to friends, college classmates, or engineering peers.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-surface-light border border-line shadow-sm">
            <span className="font-mono text-2xl font-bold text-brand-primary block mb-3">02</span>
            <h3 className="heading-3 text-brand-navy mb-2">Free demo class</h3>
            <p className="body-3 text-neutral-600">
              Your referred peer attends a live interactive mentor demonstration without upfront payment obligations.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-surface-light border border-line shadow-sm">
            <span className="font-mono text-2xl font-bold text-brand-primary block mb-3">03</span>
            <h3 className="heading-3 text-brand-navy mb-2">Both receive benefits</h3>
            <p className="body-3 text-neutral-600">
              Upon successful cohort enrollment, your peer gets a tuition waiver and you receive tuition credits or direct reward cash.
            </p>
          </div>
        </div>

        {/* Link Generator Box */}
        <div className="p-8 sm:p-10 rounded-2xl bg-surface-light border border-line shadow-sm text-center max-w-2xl mx-auto">
          <h3 className="heading-2 text-brand-navy mb-2">Your referral invitation</h3>
          <p className="body-3 text-neutral-600 mb-6">
            Copy and share this enrollment invitation on WhatsApp, LinkedIn, or email.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 bg-surface-subtle p-2 rounded-xl border border-line">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="w-full px-3 py-2 bg-transparent text-sm font-mono text-neutral-700 outline-none"
            />
            <button
              onClick={handleCopy}
              className="btn-sun text-xs py-2.5 px-5 whitespace-nowrap w-full sm:w-auto cursor-pointer"
            >
              {copied ? "Copied to clipboard" : "Copy referral link"}
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-line text-left">
            <h4 className="caption-2 uppercase text-neutral-500 font-bold tracking-wider mb-3">
              Referral terms and conditions
            </h4>
            <ul className="space-y-2 text-xs text-neutral-600">
              <li className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span>Applicable to all 22 short programs and MIU B.Voc degree enrollments.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span>Referral bonus applies once the candidate completes the initial enrollment verification.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-brand-primary flex-shrink-0" />
                <span>No limits on the number of peers an enrolled student or alumnus can refer.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
