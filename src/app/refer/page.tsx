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
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-5xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#596579] flex items-center gap-2">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Refer a peer</span>
          </nav>

          <EyebrowTag>
            <Users size={14} weight="bold" />
            <span>Peer Referral &amp; Counselling Introduction</span>
          </EyebrowTag>

          <h1 className="heading-1 text-[#101B35] max-w-3xl">
            Introduce a classmate or colleague
          </h1>

          <p className="body-2 text-[#596579] max-w-2xl">
            Share a free 45 minute live demo invitation with friends or peers exploring technical training, Advanced Diplomas, or UGC recognised B.Voc degrees.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="editorial-card p-6 space-y-2">
            <span className="text-xl font-bold text-[#2855C5] block">01</span>
            <h2 className="title-4 text-[#101B35]">Share the demo invitation</h2>
            <p className="body-4 text-[#596579]">
              Send the demo booking link via WhatsApp or submit your peer&apos;s program interest directly below.
            </p>
          </div>
          <div className="editorial-card p-6 space-y-2">
            <span className="text-xl font-bold text-[#2855C5] block">02</span>
            <h2 className="title-4 text-[#101B35]">Attend a free demo</h2>
            <p className="body-4 text-[#596579]">
              Your peer attends a 45 minute mentor led session at 11:00, 15:00, 18:00, or 20:00 IST with zero obligation.
            </p>
          </div>
          <div className="editorial-card p-6 space-y-2">
            <span className="text-xl font-bold text-[#2855C5] block">03</span>
            <h2 className="title-4 text-[#101B35]">Counselling support</h2>
            <p className="body-4 text-[#596579]">
              Our academic team coordinates applicable peer fee concessions and batch planning during counselling.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 editorial-card p-6 space-y-4">
            <h2 className="title-3 text-[#101B35]">Quick share link</h2>
            <p className="body-4 text-[#596579]">
              Copy or forward the demo invitation link directly to a friend.
            </p>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                readOnly
                value={referralLink}
                aria-label="Referral link"
                className="w-full min-h-[44px] px-3 rounded-xl bg-[#F6F8FC] border border-[#D8DFEC] text-xs font-mono text-[#101B35]"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-secondary min-h-[44px] text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  {copied ? <Check size={14} weight="bold" className="text-[#0F6E4E]" /> : <Copy size={14} weight="bold" className="text-[#2855C5]" />}
                  <span>{copied ? "Copied" : "Copy link"}</span>
                </button>
                <a
                  href={`https://wa.me/?text=${shareText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary min-h-[44px] text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <WhatsappLogo size={15} weight="fill" />
                  <span>Share</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              variant="paper"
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
