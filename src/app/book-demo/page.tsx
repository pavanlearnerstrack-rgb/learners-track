"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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

function BookDemoContent() {
  const searchParams = useSearchParams();
  const initialCourse = searchParams.get("course");
  const initialPlan = searchParams.get("plan");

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

  useEffect(() => {
    if (initialCourse && allPrograms.some((p) => p.slug === initialCourse)) {
      setProgram(initialCourse);
    }
  }, [initialCourse]);

  const progObj = allPrograms.find((p) => p.slug === program);

  const planNote =
    initialPlan === "smart"
      ? " (Smart plan)"
      : initialPlan === "advance"
        ? " (Advance plan)"
        : "";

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
      program: `${progObj?.name || program}${planNote}`,
      demoDay: selectedDay,
      demoSlot: `${selectedTime} IST`,
    });
    setSentNotice(`Continue on WhatsApp to send your ${selectedTime} IST demo request for ${selectedDay}.`);
  };

  const mailFallback = getLeadLinks({
    source: "book-demo",
    name: name.trim() || "Prospective Learner",
    phone: mobile.trim(),
    email: email.trim(),
    program: `${progObj?.name || program}${planNote}`,
    demoDay: selectedDay,
    demoSlot: `${selectedTime} IST`,
  }).mailtoUrl;

  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#596579] flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Book free demo</span>
          </nav>
          <EyebrowTag>45 Minute Live Mentor Session · Daily Slots in IST</EyebrowTag>
          <h1 className="heading-1 text-[#101B35]">Book a free live demo class</h1>
          <p className="body-2 text-[#596579] max-w-xl mx-auto">
            Pick an upcoming date and time slot (11:00, 15:00, 18:00, or 20:00 IST) to experience a live class and academic counselling across any of our 47 programs.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="editorial-card p-6 sm:p-7 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2855C5] block">
              Admissions process
            </span>
            <h2 className="heading-3 text-[#101B35]">How admissions work</h2>
            <div className="space-y-3">
              {admissionsSteps.map((s) => (
                <div key={s.step} className="p-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] flex items-start gap-3">
                  <span className="text-sm font-bold text-[#2855C5] shrink-0 mt-0.5 tabular-nums">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-semibold text-[#101B35]">{s.title}</h3>
                    <p className="text-xs text-[#596579] mt-0.5 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-[#E6EAF1] flex items-center gap-2 text-xs text-[#0F6E4E] font-semibold">
              <CheckCircle size={15} weight="fill" />
              <span>EMI available across programs · No upfront payment for demo</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 editorial-card p-6 sm:p-8">
          <form onSubmit={handleBooking} noValidate className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-semibold text-[#101B35] flex items-center gap-1.5">
                  <Calendar size={14} weight="bold" className="text-[#2855C5]" />
                  <span>1. Select session day (IST)</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowMoreDays((v) => !v)}
                  className="text-xs font-semibold text-[#2855C5] hover:underline"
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
                          ? "bg-[#101B35] text-white border-[#101B35]"
                          : "bg-[#F6F8FC] text-[#101B35] border-[#E6EAF1] hover:border-[#2855C5]"
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase font-semibold text-[#101B35] flex items-center gap-1.5">
                <Clock size={14} weight="bold" className="text-[#2855C5]" />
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
                      className={`min-h-[46px] rounded-xl text-xs font-semibold border transition-colors tabular-nums ${
                        active
                          ? "bg-[#2855C5] text-white border-[#2855C5]"
                          : "bg-[#F6F8FC] text-[#101B35] border-[#E6EAF1] hover:border-[#2855C5]"
                      }`}
                    >
                      {slot} IST
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="book-demo-program" className="text-xs uppercase font-semibold text-[#101B35] block">
                3. Select program (all 47)
              </label>
              <select
                id="book-demo-program"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#F6F8FC] border border-[#D8DFEC] text-base sm:text-xs font-medium text-[#101B35] focus:outline-none focus:border-[#2855C5]"
              >
                <optgroup label="Short Programs (22)">
                  {allPrograms
                    .filter((p) => p.kind === "short")
                    .map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name} ({p.smartFee})
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Advanced Diplomas with MIU (13)">
                  {allPrograms
                    .filter((p) => p.kind === "diploma")
                    .map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name} ({p.smartFee})
                      </option>
                    ))}
                </optgroup>
                <optgroup label="UGC Recognised B.Voc Degrees with MIU (12)">
                  {allPrograms
                    .filter((p) => p.kind === "bvoc")
                    .map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                </optgroup>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="demo-name" className="text-xs font-semibold text-[#101B35] block">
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
                  className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#D8DFEC] text-base text-[#101B35] placeholder:text-[#7A869B] focus:outline-none focus:border-[#2855C5]"
                />
                {errors.name && <p className="text-xs text-red-600 font-medium">{errors.name}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="demo-mobile" className="text-xs font-semibold text-[#101B35] block">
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
                  className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#D8DFEC] text-base text-[#101B35] placeholder:text-[#7A869B] focus:outline-none focus:border-[#2855C5] tabular-nums"
                />
                {errors.mobile && <p className="text-xs text-red-600 font-medium">{errors.mobile}</p>}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="demo-email" className="text-xs font-semibold text-[#101B35] block">
                Email address (optional)
              </label>
              <input
                id="demo-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-[#D8DFEC] text-base text-[#101B35] placeholder:text-[#7A869B] focus:outline-none focus:border-[#2855C5]"
              />
              {errors.email && <p className="text-xs text-red-600 font-medium">{errors.email}</p>}
            </div>

            <div className="space-y-3">
              <button
                type="submit"
                className="btn-primary min-h-[48px] w-full text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <WhatsappLogo size={18} weight="fill" />
                <span>Send on WhatsApp</span>
              </button>

              <a
                href={mailFallback}
                className="min-h-[40px] w-full text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center justify-center gap-1.5"
              >
                <EnvelopeSimple size={14} weight="bold" />
                <span>Or email slot request to support@learnerstrack.com</span>
              </a>
            </div>

            {sentNotice && (
              <div className="p-3.5 rounded-xl bg-[#EEF2FA] border border-[#DCE4F5] text-xs font-semibold text-[#101B35] text-center">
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

export default function BookDemoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F6F8FC]" />}>
      <BookDemoContent />
    </Suspense>
  );
}
