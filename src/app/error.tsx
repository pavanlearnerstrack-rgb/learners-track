"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const referenceId = error?.digest || "LT-ERR-VIEW";

  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />
      <section className="max-w-lg mx-auto py-24 px-4 text-center space-y-5">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-md bg-white border border-[#E6EAF1] text-[#2855C5] inline-block">
          Reference {referenceId}
        </span>
        <h1 className="heading-2 text-[#101B35]">Something went wrong</h1>
        <p className="body-3 text-[#596579]">
          This page encountered an unexpected issue while loading. Try reloading or return to our programs catalogue.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-primary min-h-[44px] px-5 py-3 text-xs font-semibold cursor-pointer"
          >
            Try again
          </button>
          <Link href="/" className="btn-secondary min-h-[44px] px-5 py-3 text-xs font-semibold inline-flex items-center">
            Return home
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
