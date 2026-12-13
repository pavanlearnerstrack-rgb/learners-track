"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calendar, Clock, WhatsappLogo, EnvelopeSimple, CheckCircle } from "@phosphor-icons/react";
import { allPrograms } from "@/lib/programs";
import { submitLead, getLeadLinks } from "@/lib/submitLead";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EyebrowTag } from "@/components/ui/GlassPanel";

const demoTimeSlots = ["11:00", "15:00", "18:00", "20:00"] as const;

function buildDays(count: number) {
  const days: { id: string; label: string }[] = [];
  const fmt = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  for (let i = 1; i <= count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      id: d.toISOString().split("T")[0],
      label: i === 1 ? `Tomorrow (${fmt.format(d)})` : fmt.format(d),
    });
  }
  return days;
}

const admissionsSteps = [
  { step: "01", title: "Free live demo", desc: "Attend a 45 minute practical mentor session at 11:00, 15:00, 18:00, or 20:00 IST." },
  { step: "02", title: "Counselling & plan", desc: "Review Smart, Advance, Advanced Diploma, or B.Voc eligibility and EMI availability." },
  { step: "03", title: "Learn by building", desc: "Join interactive classes with 1 year LMS access and capstone code reviews." },
  { step: "04", title: "Placement drives", desc: "ATS resume prep, mock technical interviews, and introductions to 200+ partners." },
];

export default function BookDemoPage() {
  const [showMoreDays, setShowMoreDays] = useState(false);
  const days = useMemo(() => buildDays(showMoreDays ? 6 : 3), [showMoreDays]);

  const [selectedDay, setSelectedDay] = useState(() => buildDays(3)[0].label);
  const [selectedTime, setSelectedTime] = useState<string>("18:00");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("full-stack-web-development");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentNotice, setSentNotice] = useState("");

  const progObj = allPrograms.find((p) => p.slug === program);

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) errs.name = "Please enter your full name";
    const digits = mobile.replace(/\D/g, "").replace(/^91/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      errs.mobile = "Enter a valid 10 digit Indian mobile number";
    }
    if (email.trim() && !email.includes("@")) {
      errs.email = "Enter a valid email address";
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    submitLead({
      source: "book-demo",
      name: name.trim(),
      phone: digits,
      email: email.trim() || undefined,
      program: progObj?.name || program,
      demoDay: selectedDay,
      demoSlot: `${selectedTime} IST`,
    });
    setSentNotice(`Opened WhatsApp to confirm your ${selectedTime} IST demo request for ${selectedDay}.`);
  };

  const mailFallback = getLeadLinks({
    source: "book-demo",
    name: name.trim() || "Prospective Learner",
    phone: mobile.trim(),
    email: email.trim(),
    program: progObj?.name || program,
    demoDay: selectedDay,
    demoSlot: `${selectedTime} IST`,
  }).mailtoUrl;

  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-5xl mx-auto text-center space-y-4 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#9CB0DE] flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-white min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Book free demo</span>
          </nav>
          <EyebrowTag>45 Minute Live Mentor Session · Daily Slots in IST</EyebrowTag>
          <h1 className="heading-1 font-semibold text-balance">
            Book a <span className="hero-text-gradient">free live demo class</span>
          </h1>
          <p className="body-2 text-[#C7D4F2] max-w-xl mx-auto prose-justify">
            Pick an upcoming date and time slot (11:00, 15:00, 18:00, or 20:00 IST) to experience a live class and academic counselling across any of our 47 programs.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Compact Admissions 4-Step Block (replaces old /admissions) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-6 sm:p-7 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA] block">
              Admissions process
            </span>
            <h2 className="heading-3 text-white font-semibold">How admissions work</h2>
            <div className="space-y-3">
              {admissionsSteps.map((s) => (
                <div key={s.step} className="glass-card p-4 flex items-start gap-3">
                  <span className="font-mono text-sm font-semibold text-[#38CFEA] shrink-0 mt-0.5 tabular-nums">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-white">{s.title}</h3>
                    <p className="text-xs text-[#C7D4F2] mt-0.5 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-[#4AE0AD] font-semibold">
              <CheckCircle size={15} weight="fill" />
              <span>EMI available across programs · No upfront payment for demo</span>
            </div>
          </div>
        </div>

        {/* Right: Real Slot Picker + WhatsApp Submission */}
        <div className="lg:col-span-7 glass-panel p-6 sm:p-8">
          <form onSubmit={handleBooking} noValidate className="space-y-6">
            {/* Day Selection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-semibold text-[#D4DFF7] flex items-center gap-1.5">
                  <Calendar size={14} weight="bold" className="text-[#38CFEA]" />
                  <span>1. Select session day (IST)</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowMoreDays((v) => !v)}
                  className="text-xs font-semibold text-[#38CFEA] hover:text-white min-h-[44px] px-2"
                >
                  {showMoreDays ? "Show next 3 days" : "More days"}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {days.map((d) => {
                  const active = selectedDay === d.label;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDay(d.label)}
                      className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition-colors ${
                        active
                          ? "bg-[#215AEF] text-white border-[#38CFEA]/50"
                          : "bg-[#070D24]/80 text-[#C7D4F2] border-white/15 hover:border-[#38CFEA]/50"
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slots */}
            <div className="space-y-2">
              <span className="text-xs uppercase font-semibold text-[#D4DFF7] flex items-center gap-1.5">
                <Clock size={14} weight="bold" className="text-[#38CFEA]" />
                <span>2. Select demo time (45 mins · IST)</span>
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {demoTimeSlots.map((slot) => {
                  const active = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`min-h-[46px] rounded-xl font-mono text-xs font-semibold border transition-colors tabular-nums ${
                        active
                          ? "bg-[#215AEF] text-white border-[#38CFEA]/50"
                          : "bg-[#070D24]/80 text-[#C7D4F2] border-white/15 hover:border-[#38CFEA]/50"
                      }`}
                    >
                      {slot} IST
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grouped 47-Program Selector */}
            <div className="space-y-1.5">
              <label htmlFor="book-demo-program" className="text-xs uppercase font-semibold text-[#D4DFF7] block">
                3. Select program (all 47)
              </label>
              <select
                id="book-demo-program"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070D24] border border-white/15 text-base sm:text-xs font-medium text-white focus:outline-none focus:border-[#38CFEA]"
              >
                <optgroup label="Short Programs (22)" className="bg-[#070D24] text-white">
                  {allPrograms
                    .filter((p) => p.kind === "short")
                    .map((p) => (
                      <option key={p.id} value={p.slug} className="bg-[#070D24] text-white">
                        {p.name} ({p.smartFee})
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Advanced Diplomas with MIU (13)" className="bg-[#070D24] text-white">
                  {allPrograms
                    .filter((p) => p.kind === "diploma")
                    .map((p) => (
                      <option key={p.id} value={p.slug} className="bg-[#070D24] text-white">
                        {p.name} ({p.smartFee})
                      </option>
                    ))}
                </optgroup>
                <optgroup label="UGC Recognised B.Voc Degrees with MIU (12)" className="bg-[#070D24] text-white">
                  {allPrograms
                    .filter((p) => p.kind === "bvoc")
                    .map((p) => (
                      <option key={p.id} value={p.slug} className="bg-[#070D24] text-white">
                        {p.name}
                      </option>
                    ))}
                </optgroup>
              </select>
            </div>

            {/* Learner Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="demo-name" className="text-xs font-semibold text-[#D4DFF7] block">
                  Full name
                </label>
                <input
                  id="demo-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070D24]/90 border border-white/15 text-base text-white placeholder:text-[#94A3C4] focus:outline-none focus:border-[#38CFEA]"
                />
                {errors.name && <p className="text-xs text-red-400 font-medium">{errors.name}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="demo-mobile" className="text-xs font-semibold text-[#D4DFF7] block">
                  Mobile number (WhatsApp)
                </label>
                <input
                  id="demo-mobile"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10 digit mobile"
                  className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070D24]/90 border border-white/15 text-base font-mono text-white placeholder:text-[#94A3C4] focus:outline-none focus:border-[#38CFEA]"
                />
                {errors.mobile && <p className="text-xs text-red-400 font-medium">{errors.mobile}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="demo-email" className="text-xs font-semibold text-[#D4DFF7] block">
                Email address (optional)
              </label>
              <input
                id="demo-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070D24]/90 border border-white/15 text-base text-white placeholder:text-[#94A3C4] focus:outline-none focus:border-[#38CFEA]"
              />
              {errors.email && <p className="text-xs text-red-400 font-medium">{errors.email}</p>}
            </div>

            <div className="space-y-3">
              <button
                type="submit"
                className="btn-electric min-h-[48px] w-full text-sm font-semibold inline-flex items-center justify-center gap-2 rounded-xl"
              >
                <WhatsappLogo size={18} weight="fill" />
                <span>Send on WhatsApp</span>
              </button>

              <a
                href={mailFallback}
                className="min-h-[44px] w-full text-xs font-semibold text-[#38CFEA] hover:text-white inline-flex items-center justify-center gap-1.5"
              >
                <EnvelopeSimple size={14} weight="bold" />
                <span>Or email slot request to support@learnerstrack.com</span>
              </a>
            </div>

            {sentNotice && (
              <div className="p-3.5 rounded-xl bg-[#38CFEA]/12 border border-[#38CFEA]/30 text-xs font-semibold text-[#9EF0FF] text-center">
                {sentNotice}
              </div>
            )}
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
