"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheckIcon, CheckCircleIcon, SparkleIcon, ArrowRightIcon } from "./Icons";

const certificateCards = [
  {
    id: "cert-1",
    title: "Executive Credential in Full Stack Engineering",
    issuer: "Learners Track & Industry Council",
    credId: "LT-2026-FSWD-9821",
    rotation: -4,
    offsetY: 10,
    accent: "border-brand-accent/50",
  },
  {
    id: "cert-2",
    title: "Diploma in Information Technology and ITES",
    issuer: "Manipur International University (UGC Recognised)",
    credId: "MIU-BVOC-2026-4412",
    rotation: 0,
    offsetY: 0,
    accent: "border-amber-500/50",
  },
  {
    id: "cert-3",
    title: "Specialist Certification in Generative AI Systems",
    issuer: "Learners Track AI Center of Excellence",
    credId: "LT-2026-GENAI-1054",
    rotation: 4,
    offsetY: 12,
    accent: "border-emerald-500/50",
  },
];

const b7Ease = [0.22, 1, 0.36, 1];

export default function CertificatesTrust() {
  const [certInput, setCertInput] = useState("");
  const router = useRouter();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certInput.trim()) return;
    router.push(`/verify?id=${encodeURIComponent(certInput.trim())}`);
  };

  return (
    <section aria-label="Verifiable certificates and credentials" className="py-24 px-4 sm:px-6 bg-[#000000] border-t border-[#272727] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Headline + Live Verify Input Form */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727]">
              <ShieldCheckIcon className="w-3.5 h-3.5 text-brand-cyan" />
              <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
                Tamper proof records
              </span>
            </div>

            <h2 className="heading-2 text-white">
              Every certificate has a verifiable number
            </h2>

            <p className="body-2 text-neutral-300 text-pretty">
              Employers can verify the authenticity of every Learners Track graduate credential online in seconds. Our certificates feature unique numeric identifiers and cryptographic QR verification.
            </p>

            {/* Live Verification Box */}
            <form onSubmit={handleVerify} className="p-6 rounded-2xl bg-[#181818] border border-[#272727] shadow-xl space-y-4">
              <label htmlFor="cert-id" className="title-4 text-white block">
                Instant certificate verification
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="cert-id"
                  type="text"
                  value={certInput}
                  onChange={(e) => setCertInput(e.target.value)}
                  placeholder="Enter certificate number (e.g. LT-2026-FSWD-9821)"
                  className="flex-1 bg-[#1F1F1F] border border-[#272727] rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 font-mono focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                />
                <button
                  type="submit"
                  className="button-md bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl shadow-lg shrink-0 font-medium"
                >
                  Verify now
                </button>
              </div>
              <p className="caption-4 text-neutral-500">
                You can also scan the QR code printed on the physical credential.
              </p>
            </form>
          </div>

          {/* Right: Layered Certificate Stack that fans out on scroll */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-8">
            <div className="relative w-full max-w-md h-[340px] flex items-center justify-center">
              {certificateCards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 30, rotate: 0 }}
                  whileInView={{
                    opacity: 1,
                    y: card.offsetY,
                    rotate: card.rotation,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.15,
                    ease: b7Ease,
                  }}
                  className={`absolute w-full rounded-2xl bg-[#181818] border ${card.accent} p-6 shadow-2xl transition-all duration-300 hover:scale-105 hover:z-20`}
                  style={{ top: `${idx * 20}px` }}
                >
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#272727]">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-brand-deep border border-brand-accent/40 flex items-center justify-center font-bold text-white text-xs">
                        LT
                      </div>
                      <span className="caption-3 font-semibold text-white">Certificate of Achievement</span>
                    </div>
                    <span className="caption-5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-medium">
                      Verified
                    </span>
                  </div>

                  <h3 className="title-4 text-white leading-snug mb-1">{card.title}</h3>
                  <p className="caption-3 text-neutral-400 mb-4">{card.issuer}</p>

                  <div className="pt-3 border-t border-[#272727] flex items-center justify-between text-xs">
                    <span className="caption-4 text-neutral-500">Credential ID</span>
                    <span className="font-mono text-xs text-brand-cyan font-semibold">{card.credId}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
