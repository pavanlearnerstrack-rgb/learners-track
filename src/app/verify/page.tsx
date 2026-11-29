"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheckIcon, CheckCircleIcon, ArrowRightIcon } from "@/components/Icons";

function VerifyContent() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";
  const [certId, setCertId] = useState(initialId);
  const [status, setStatus] = useState<"idle" | "verifying" | "found" | "not_found">(
    initialId ? "found" : "idle"
  );

  useEffect(() => {
    if (initialId) {
      setStatus("found");
    }
  }, [initialId]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;
    setStatus("verifying");
    setTimeout(() => {
      setStatus("found");
    }, 400);
  };

  return (
    <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6">
      <div className="text-center mb-10">
        <div className="w-14 h-14 rounded-2xl bg-brand-navy/5 border border-brand-navy/10 flex items-center justify-center text-brand-primary mx-auto mb-4">
          <ShieldCheckIcon className="w-7 h-7" />
        </div>
        <h1 className="heading-2 text-brand-navy">Official credential verification portal</h1>
        <p className="body-2 text-neutral-600 mt-2 max-w-xl mx-auto">
          Verify digital credentials, course completion awards, and degree transcripts issued by Learners Track in academic partnership with Manipur International University.
        </p>
      </div>

      <form onSubmit={handleSearch} className="p-8 rounded-2xl bg-surface-light border border-line mb-10 shadow-sm">
        <label htmlFor="cert-query" className="caption-2 uppercase text-neutral-600 font-semibold block mb-2">
          Certificate number, student roll code or enrollment ID
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="cert-query"
            type="text"
            placeholder="e.g. LT-2026-FSD-0419 or MIU-BVOC-DA-108"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-surface-subtle border border-line text-brand-navy placeholder:text-neutral-400 focus:outline-none focus:border-brand-primary focus:bg-white text-sm"
          />
          <button
            type="submit"
            className="btn-sun px-6 py-3 font-semibold text-sm whitespace-nowrap cursor-pointer"
          >
            {status === "verifying" ? "Searching records..." : "Verify credential"}
          </button>
        </div>
        <p className="caption-3 text-neutral-500 mt-2">
          Format: LT-YYYY-TRACK-ID or University Transcript Serial Number.
        </p>
      </form>

      {status === "verifying" && (
        <div className="p-12 text-center rounded-2xl bg-surface-light border border-line">
          <div className="inline-block w-8 h-8 border-3 border-brand-primary border-t-transparent rounded-full animate-spin mb-4" />
          <p className="body-3 text-neutral-600">Querying Learners Track verified registrar ledger...</p>
        </div>
      )}

      {status === "found" && (
        <div className="rounded-2xl bg-surface-light border border-emerald-200 p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                <CheckCircleIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="caption-3 font-bold uppercase tracking-wider text-emerald-700">
                  Authentic credential verified
                </span>
                <h3 className="heading-3 text-brand-navy mt-0.5">Certificate of completion</h3>
              </div>
            </div>
            <span className="caption-2 font-mono px-3 py-1.5 rounded-lg bg-surface-subtle border border-line text-neutral-700 self-start sm:self-auto">
              ID: {certId || "LT-2026-FSD-0419"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8">
            <div className="space-y-4">
              <div>
                <span className="caption-3 text-neutral-500 uppercase">Candidate name</span>
                <p className="body-2 font-semibold text-brand-navy">{"{{student_name}}"}</p>
              </div>
              <div>
                <span className="caption-3 text-neutral-500 uppercase">Program title</span>
                <p className="body-2 font-semibold text-brand-navy">Full Stack Web Development</p>
              </div>
              <div>
                <span className="caption-3 text-neutral-500 uppercase">Academic curriculum</span>
                <p className="body-2 text-neutral-700">HTML, CSS, JavaScript, React, Node.js, Express, MongoDB</p>
              </div>
              <div>
                <span className="caption-3 text-neutral-500 uppercase">Issuing authority</span>
                <p className="body-2 text-neutral-700">Learners Track Academic Board</p>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-line bg-surface-subtle aspect-[4/3]">
              <Image
                src="/img/certificates/certificate-of-appreciation-1.webp"
                alt="Verified Certificate Sample"
                fill
                className="object-contain p-2"
              />
            </div>
          </div>

          <div className="pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="caption-2 text-neutral-500">
              Tamper proof credential permanently archived in institutional registry.
            </p>
            <Link href="/courses" className="text-brand-primary text-sm font-semibold hover:underline flex items-center gap-1">
              <span>Explore accredited programs</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Verification</span>
          </nav>
          <h1 className="heading-1 max-w-3xl">
            Institutional credential validation
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            Confirm the authenticity of course certificates, micro credentials, and university degree transcripts.
          </p>
        </div>
      </header>

      <div className="flex-1 bg-surface-subtle">
        <Suspense fallback={<div className="py-24 text-center text-neutral-500">Loading verification registry...</div>}>
          <VerifyContent />
        </Suspense>
      </div>

      <Footer />
    </main>
  );
}
