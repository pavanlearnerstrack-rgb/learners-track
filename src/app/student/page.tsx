"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCapIcon, CheckCircleIcon, ArrowRightIcon, LockIcon } from "@/components/Icons";

export default function StudentPortalPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg("Please enter both your registered student email and password.");
      return;
    }
    setLoading(true);
    setErrorMsg("");
    setTimeout(() => {
      setLoading(false);
      setErrorMsg("Invalid credentials or batch access inactive. Please reach out to student support.");
    }, 800);
  };

  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Student portal</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4 text-brand-accent text-xs font-semibold">
            <GraduationCapIcon className="w-4 h-4" />
            <span>Learning Management System (LMS)</span>
          </div>
          <h1 className="heading-1 max-w-3xl">
            Student learning management access
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            Access your 1 year LMS curriculum, recorded live classes, code repositories, capstone assignments, and interview preparation materials.
          </p>
        </div>
      </header>

      <section className="py-20 px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Sign In Card */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-surface-light border border-line shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-brand-navy/5 text-brand-primary flex items-center justify-center">
                  <LockIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="heading-3 text-brand-navy">Student LMS sign in</h2>
                  <p className="caption-2 text-neutral-500">Enter your registered student credentials</p>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs mb-6 font-medium">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="caption-2 uppercase text-neutral-600 font-semibold block mb-2">
                    Student email address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="student@learnerstrack.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface-subtle border border-line text-brand-navy placeholder:text-neutral-400 focus:outline-none focus:border-brand-primary focus:bg-white text-sm"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="caption-2 uppercase text-neutral-600 font-semibold block">
                      Password
                    </label>
                    <a href="mailto:support@learnerstrack.com" className="caption-3 text-brand-primary hover:underline">
                      Forgot password?
                    </a>
                  </div>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-surface-subtle border border-line text-brand-navy placeholder:text-neutral-400 focus:outline-none focus:border-brand-primary focus:bg-white text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-sun w-full py-3.5 font-bold text-sm cursor-pointer disabled:opacity-50"
                >
                  {loading ? "Verifying authorization..." : "Sign in to LMS portal"}
                </button>
              </form>

              <div className="mt-8 pt-6 border-t border-line text-center">
                <p className="caption-2 text-neutral-600">
                  New to Learners Track?{" "}
                  <Link href="/book-demo" className="font-semibold text-brand-primary hover:underline">
                    Book a free demo class
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Student Benefits Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-brand-tint border border-brand-navy/10">
              <h3 className="heading-3 text-brand-navy mb-4">Included in your enrollment</h3>
              <ul className="space-y-3.5">
                {[
                  "1 full year of continuous LMS access",
                  "Daily recorded video sessions and transcripts",
                  "Mentor authored class notes and slides",
                  "Capstone repository code reviews",
                  "ATS friendly resume review sessions",
                  "Community discussion forums and office hours",
                ].map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-neutral-800">
                    <CheckCircleIcon className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-surface-light border border-line">
              <h4 className="body-2 font-bold text-brand-navy mb-1">Need technical assistance?</h4>
              <p className="caption-2 text-neutral-600 mb-3">
                Our support team helps with batch changes, login resets, or lecture recordings.
              </p>
              <p className="caption-2 font-semibold text-brand-primary">
                Call: +91 9646362327 | Email: support@learnerstrack.com
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
