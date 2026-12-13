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
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <Navbar />
      <section className="max-w-lg mx-auto py-24 px-4 text-center space-y-5">
        <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-tint border border-line text-brand-primary inline-block">
          Reference {referenceId}
        </span>
        <h1 className="heading-2 text-brand-navy">Something went wrong</h1>
        <p className="body-3 text-slate">
          This page encountered an unexpected issue while loading. Try reloading or return to our programs catalogue.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-sun min-h-[44px] px-5 py-3 text-xs font-bold cursor-pointer"
          >
            Try again
          </button>
          <Link href="/" className="btn-navy min-h-[44px] px-5 py-3 text-xs font-bold inline-flex items-center">
            Return home
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
