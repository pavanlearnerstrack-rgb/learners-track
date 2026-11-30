"use client";

import React, { useState } from "react";
import Link from "next/link";
import { programs } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircleIcon, SparkleIcon } from "@/components/Icons";

const days = [
  { id: "today", label: "Today", sub: "Upcoming slot" },
  { id: "tomorrow", label: "Tomorrow", sub: "Evening batch" },
  { id: "saturday", label: "Saturday", sub: "Weekend cohort" },
  { id: "sunday", label: "Sunday", sub: "Weekend cohort" },
];

const timeSlots = ["11:00 AM", "03:00 PM", "06:00 PM", "08:00 PM"];

export default function BookDemoPage() {
  const [selectedDay, setSelectedDay] = useState("today");
  const [selectedTime, setSelectedTime] = useState("06:00 PM");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("full-stack-web-development");
  const [booked, setBooked] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Full name is required";
    if (!mobile.trim()) {
      errs.mobile = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(mobile.replace(/\D/g, ""))) {
      errs.mobile = "Please provide a valid 10 digit Indian mobile number";
    }
    if (!email.trim() || !email.includes("@")) errs.email = "Valid email is required";

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setBooked(true);
  };

  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      <section className="bg-[#0A1540] text-white py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <span className="caption-3 uppercase font-bold text-[#FFD400] tracking-wider block">
            45 Minute Live Preview
          </span>
          <h1 className="heading-1 hero-text-gradient">
            Book a free live demo class
          </h1>
          <p className="body-2 text-[#E6E9F5] max-w-xl mx-auto text-pretty">
            Experience our live interactive instruction, code environment, and career roadmap with an industry mentor.
          </p>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 max-w-2xl mx-auto w-full">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#FAFBFD] border border-[#E3E7F1] shadow-xl">
          {booked ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#0F7B57] flex items-center justify-center mx-auto">
                <CheckCircleIcon className="w-10 h-10" />
              </div>
              <h2 className="title-2 font-bold text-[#0A1540]">Demo class confirmed</h2>
              <p className="body-3 text-[#555F80] max-w-md mx-auto">
                Thank you, <strong className="text-[#0A1540]">{name}</strong>. Your session is reserved for <strong className="text-[#0A1540]">{selectedDay.toUpperCase()}</strong> at <strong className="text-[#0A1540]">{selectedTime} IST</strong>.
              </p>
              <p className="caption-3 text-[#555F80]">
                We sent your Google Meet link and calendar invite to <strong className="text-[#0A1540]">{email}</strong> and WhatsApp <strong className="text-[#0A1540]">{mobile}</strong>.
              </p>
              <Link href="/" className="button-md btn-navy inline-block mt-4 font-bold">
                Return to home page
              </Link>
            </div>
          ) : (
            <form onSubmit={handleBooking} noValidate className="space-y-6">
              {/* Day selection */}
              <div>
                <label className="caption-3 uppercase font-bold text-[#0A1540] block mb-2">
                  1. Select session day (IST)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {days.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDay(d.id)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        selectedDay === d.id
                          ? "bg-[#0A1540] text-white border-[#0A1540]"
                          : "bg-white text-[#555F80] border-[#E3E7F1] hover:border-[#0A1540]"
                      }`}
                    >
                      <span className="title-5 font-bold block">{d.label}</span>
                      <span className="caption-5 opacity-80 block">{d.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time selection */}
              <div>
                <label className="caption-3 uppercase font-bold text-[#0A1540] block mb-2">
                  2. Select session timing
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {timeSlots.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTime(t)}
                      className={`py-2.5 px-3 rounded-xl border text-center font-mono text-xs font-bold transition-all ${
                        selectedTime === t
                          ? "bg-[#FFD400] text-[#0A1540] border-[#FFD400] shadow-sm"
                          : "bg-white text-[#0A1540] border-[#E3E7F1] hover:border-[#283B8E]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Program choice */}
              <div>
                <label htmlFor="demo-program" className="caption-3 uppercase font-bold text-[#0A1540] block mb-2">
                  3. Select career program of interest
                </label>
                <select
                  id="demo-program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full bg-white border border-[#E3E7F1] rounded-xl px-4 py-2.5 text-xs font-semibold text-[#0A1540] focus:outline-none focus:border-[#283B8E]"
                >
                  {programs.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.name} ({p.track})
                    </option>
                  ))}
                </select>
              </div>

              {/* Contact info */}
              <div className="space-y-4 pt-2 border-t border-[#E3E7F1]">
                <label className="caption-3 uppercase font-bold text-[#0A1540] block">
                  4. Your contact details
                </label>

                <div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name *"
                    className={`w-full bg-white border rounded-xl px-4 py-2.5 text-xs text-[#0A1540] placeholder-[#555F80] focus:outline-none ${
                      errors.name ? "border-rose-500" : "border-[#E3E7F1] focus:border-[#283B8E]"
                    }`}
                  />
                  {errors.name && <span className="caption-5 text-rose-600 mt-1 block">{errors.name}</span>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10 digit mobile number *"
                      className={`w-full bg-white border rounded-xl px-4 py-2.5 text-xs text-[#0A1540] font-mono placeholder-[#555F80] focus:outline-none ${
                        errors.mobile ? "border-rose-500" : "border-[#E3E7F1] focus:border-[#283B8E]"
                      }`}
                    />
                    {errors.mobile && <span className="caption-5 text-rose-600 mt-1 block">{errors.mobile}</span>}
                  </div>

                  <div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address *"
                      className={`w-full bg-white border rounded-xl px-4 py-2.5 text-xs text-[#0A1540] placeholder-[#555F80] focus:outline-none ${
                        errors.email ? "border-rose-500" : "border-[#E3E7F1] focus:border-[#283B8E]"
                      }`}
                    />
                    {errors.email && <span className="caption-5 text-rose-600 mt-1 block">{errors.email}</span>}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full button-lg btn-sun font-bold"
              >
                Confirm free demo booking ({selectedTime})
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Compact Static 4-Step Trajectory Block */}
      <section className="py-14 px-4 sm:px-6 bg-[#FAFBFD] border-t border-[#E3E7F1]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block mb-1">
              Admission & Career Trajectory
            </span>
            <h2 className="heading-3 text-[#0A1540]">
              Four steps from enrollment to corporate placement
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm">
              <span className="font-mono text-xl font-black text-[#283B8E] block mb-2">01</span>
              <h3 className="title-4 font-bold text-[#0A1540] mb-1">Free live demo</h3>
              <p className="caption-2 text-[#555F80] leading-relaxed">
                45 minute practical live class with a mentor to test the interface and teaching style.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm">
              <span className="font-mono text-xl font-black text-[#283B8E] block mb-2">02</span>
              <h3 className="title-4 font-bold text-[#0A1540] mb-1">Academic counselling</h3>
              <p className="caption-2 text-[#555F80] leading-relaxed">
                One on one guidance to choose between Smart Learning and Advance Learning for your goals.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm">
              <span className="font-mono text-xl font-black text-[#283B8E] block mb-2">03</span>
              <h3 className="title-4 font-bold text-[#0A1540] mb-1">Learn by building</h3>
              <p className="caption-2 text-[#555F80] leading-relaxed">
                Practical capstones, version control sprints, and 1 year access to LMS revision archives.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm">
              <span className="font-mono text-xl font-black text-[#283B8E] block mb-2">04</span>
              <h3 className="title-4 font-bold text-[#0A1540] mb-1">Placement drives</h3>
              <p className="caption-2 text-[#555F80] leading-relaxed">
                ATS friendly resume overhaul, mock interviews, and hiring drives with 200+ partner companies.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
