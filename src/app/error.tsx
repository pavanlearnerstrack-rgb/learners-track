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
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />
      <section className="max-w-lg mx-auto pt-36 pb-24 px-4 text-center space-y-5">
        <span className="text-xs font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[#38CFEA] inline-block">
          Reference {referenceId}
        </span>
        <h1 className="heading-2 text-white font-semibold">Something went wrong</h1>
        <p className="body-3 text-[#C7D4F2]">
          This page encountered an unexpected issue while loading. Try reloading or return to our programs catalogue.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-electric min-h-[44px] px-5 py-3 text-xs font-semibold cursor-pointer rounded-xl"
          >
            Try again
          </button>
          <Link href="/" className="btn-glass min-h-[44px] px-5 py-3 text-xs font-semibold inline-flex items-center rounded-xl">
            Return home
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
