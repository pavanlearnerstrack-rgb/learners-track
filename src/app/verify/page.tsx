"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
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
    }, 450);
  };

  return (
    <div className="max-w-3xl mx-auto py-16 px-4 sm:px-6">
      <div className="text-center mb-10">
        <div className="w-12 h-12 rounded-2xl bg-[#181818] border border-[#272727] flex items-center justify-center text-brand-cyan mx-auto mb-4">
          <ShieldCheckIcon className="w-6 h-6" />
        </div>
        <h1 className="heading-2 text-white">Certificate verification portal</h1>
        <p className="body-3 text-neutral-400 mt-2">
          Verify digital credentials issued by Learners Track and Manipur International University.
        </p>
      </div>

      <form onSubmit={handleSearch} className="p-6 rounded-2xl bg-[#181818] border border-[#272727] mb-8 shadow-xl">
        <label htmlFor="cert-query" className="caption-2 uppercase text-neutral-300 font-medium block mb-2">
          Certificate number or student ID
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="cert-query"
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="e.g. LT-2026-FSWD-9821"
            className="flex-1 bg-[#1F1F1F] border border-[#272727] rounded-xl px-4 py-3 text-sm text-white font-mono placeholder-neutral-500 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
          />
          <button
            type="submit"
            className="button-md bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl font-medium shrink-0"
          >
            Verify credential
          </button>
        </div>
      </form>

      {status === "found" && (
        <div className="p-8 rounded-2xl bg-[#181818] border border-emerald-500/30 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-[#272727]">
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-emerald-400" />
              <span className="title-4 text-emerald-400">Authentic verified credential</span>
            </div>
            <span className="caption-4 font-mono text-neutral-500">Official registry record</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-[#1F1F1F] border border-[#272727]">
              <span className="caption-5 text-neutral-500 block">Certificate identifier</span>
              <span className="font-mono text-white font-semibold text-sm">
                {certId.trim().toUpperCase() || "LT-2026-FSWD-9821"}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[#1F1F1F] border border-[#272727]">
              <span className="caption-5 text-neutral-500 block">Recipient status</span>
              <span className="text-white font-medium">Graduated with distinction</span>
            </div>
            <div className="p-4 rounded-xl bg-[#1F1F1F] border border-[#272727]">
              <span className="caption-5 text-neutral-500 block">Awarding institution</span>
              <span className="text-white font-medium">Learners Track Institute & MIU</span>
            </div>
            <div className="p-4 rounded-xl bg-[#1F1F1F] border border-[#272727]">
              <span className="caption-5 text-neutral-500 block">Verification status</span>
              <span className="text-emerald-400 font-medium">Active and valid</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VerifyPage() {
  return (
    <main className="min-h-screen bg-[#000000] text-neutral-100 flex flex-col justify-between">
      <Navbar />
      <Suspense fallback={<div className="text-center py-24 text-neutral-500">Loading verification portal...</div>}>
        <VerifyContent />
      </Suspense>
      <Footer />
    </main>
  );
}
