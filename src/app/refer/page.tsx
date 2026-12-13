"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Users, WhatsappLogo, Copy, Check } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export default function ReferPage() {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://www.learnerstrack.com/book-demo";
  const shareText = encodeURIComponent(
    `Explore live mentor led technical courses, MIU Advanced Diplomas, and B.Voc degrees at Learners Track: ${referralLink}`
  );

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-5xl mx-auto space-y-4 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#9CB0DE] flex items-center gap-2">
            <Link href="/" className="hover:text-white min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Refer a peer</span>
          </nav>

          <EyebrowTag>
            <Users size={14} weight="bold" className="mr-1.5" />
            <span>Peer Referral &amp; Counselling Introduction</span>
          </EyebrowTag>

          <h1 className="heading-1 font-semibold max-w-3xl text-balance">
            Introduce a <span className="hero-text-gradient">classmate or colleague</span>
          </h1>

          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
            Share a free 45 minute live demo invitation with friends or peers exploring technical training, Advanced Diplomas, or UGC recognised B.Voc degrees.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 space-y-2">
            <span className="font-mono text-xl font-semibold text-[#38CFEA] block">01</span>
            <h2 className="title-4 font-semibold text-white">Share the demo invitation</h2>
            <p className="body-4 text-[#C7D4F2] prose-justify">
              Send the demo booking link via WhatsApp or submit your peer&apos;s program interest directly below.
            </p>
          </div>
          <div className="glass-card p-6 space-y-2">
            <span className="font-mono text-xl font-semibold text-[#38CFEA] block">02</span>
            <h2 className="title-4 font-semibold text-white">Attend a free demo</h2>
            <p className="body-4 text-[#C7D4F2] prose-justify">
              Your peer attends a 45 minute mentor led session at 11:00, 15:00, 18:00, or 20:00 IST with zero obligation.
            </p>
          </div>
          <div className="glass-card p-6 space-y-2">
            <span className="font-mono text-xl font-semibold text-[#38CFEA] block">03</span>
            <h2 className="title-4 font-semibold text-white">Counselling support</h2>
            <p className="body-4 text-[#C7D4F2] prose-justify">
              Our academic team coordinates applicable peer fee concessions and batch planning during counselling.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 glass-panel p-6 space-y-4">
            <h2 className="title-3 font-semibold text-white">Quick share link</h2>
            <p className="body-4 text-[#C7D4F2]">
              Copy or forward the demo invitation link directly to a friend.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                readOnly
                value={referralLink}
                aria-label="Referral link"
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#070D24]/90 border border-white/15 text-xs font-mono text-white"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-glass min-h-[44px] text-xs font-semibold inline-flex items-center justify-center gap-1.5 rounded-xl"
                >
                  {copied ? <Check size={14} weight="bold" className="text-[#4AE0AD]" /> : <Copy size={14} weight="bold" className="text-[#38CFEA]" />}
                  <span>{copied ? "Copied" : "Copy link"}</span>
                </button>
                <a
                  href={`https://wa.me/?text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-electric min-h-[44px] text-xs font-semibold inline-flex items-center justify-center gap-1.5 rounded-xl"
                >
                  <WhatsappLogo size={15} weight="fill" />
                  <span>Share</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              source="refer"
              heading="Submit a peer referral via WhatsApp"
              subheading="Share your details and the recommended program; mention your friend&apos;s name in WhatsApp after clicking Send."
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
