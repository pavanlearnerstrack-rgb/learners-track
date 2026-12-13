"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, WhatsappLogo } from "@phosphor-icons/react";
import { allPrograms } from "@/lib/programs";
import { getLeadLinks } from "@/lib/submitLead";
import { EyebrowTag } from "@/components/ui/GlassPanel";

const demoTimeSlots = ["11:00", "15:00", "18:00", "20:00"] as const;

function buildUpcomingDays(count: number) {
  const days: { id: string; label: string }[] = [];
  const formatter = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  for (let i = 1; i <= count; i++) {
    const dt = new Date();
    dt.setDate(dt.getDate() + i);
    days.push({
      id: dt.toISOString().split("T")[0],
      label: i === 1 ? `Tomorrow (${formatter.format(dt)})` : formatter.format(dt),
    });
  }
  return days;
}

const journeySteps = [
  {
    step: "01",
    title: "Free demo class",
    desc: "Attend a 45 minute live session with an engineering or domain mentor before making any commitment.",
  },
  {
    step: "02",
    title: "Counselling & plan",
    desc: "Align your target role and schedule with Smart, Advance, Advanced Diploma, or B.Voc tracks and EMI availability.",
  },
  {
    step: "03",
    title: "Learn by building",
    desc: "Complete guided coding sprints and industry projects backed by 1 year LMS video archives.",
  },
  {
    step: "04",
    title: "Placement support",
    desc: "Overhaul your ATS resume, practise mock interviews, and connect with 200+ hiring partners.",
  },
];

export default function JourneyTeaser() {
  const [showMoreDays, setShowMoreDays] = useState(false);
  const days = useMemo(() => buildUpcomingDays(showMoreDays ? 6 : 3), [showMoreDays]);

  const [selectedDay, setSelectedDay] = useState(() => buildUpcomingDays(3)[0].label);
  const [selectedSlot, setSelectedSlot] = useState<string>("18:00");
  const [selectedProgram, setSelectedProgram] = useState("full-stack-web-development");
  const [learnerName, setLearnerName] = useState("");
  const [learnerPhone, setLearnerPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = learnerPhone.replace(/\D/g, "").replace(/^91/, "");
    if (learnerName.trim().length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setErrorMsg("Enter a valid 10 digit Indian mobile number.");
      return;
    }
    setErrorMsg("");
    const progObj = allPrograms.find((p) => p.slug === selectedProgram);
    const links = getLeadLinks({
      name: learnerName.trim(),
      phone: digits,
      program: progObj?.name || selectedProgram,
      demoDay: selectedDay,
      demoSlot: `${selectedSlot} IST`,
      source: "book-demo",
    });
    window.open(links.whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      aria-label="Learner journey and live demo slots"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#070D24] border-b border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Connected 4-Step Vertical Track */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-3">
            <EyebrowTag>Four Step Trajectory</EyebrowTag>
            <h2 className="heading-2 text-white">
              From <span className="hero-text-gradient">first call</span> to interview room
            </h2>
            <p className="body-3 text-[#B6C3E0] prose-justify">
              A clear, transparent sequence moving every learner from free exploration to portfolio proof and employer introductions.
            </p>
          </div>

          <div className="relative pl-6 border-l border-[#2F6BFF]/40 space-y-6">
            {journeySteps.map((s) => (
              <div key={s.step} className="relative">
                <span className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#38CFEA] shadow-[0_0_12px_rgba(56,207,234,0.8)]" />
                <div className="glass-card p-5 space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#38CFEA] tabular-nums">
                    STEP {s.step}
                  </span>
                  <h3 className="title-4 text-white">{s.title}</h3>
                  <p className="text-xs text-[#B6C3E0] leading-relaxed prose-justify">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Demo Slot Picker inside Glass Panel */}
        <div className="lg:col-span-6 glass-panel p-6 sm:p-8 space-y-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#38CFEA] block">
                Free Live Mentor Demo
              </span>
              <h3 className="title-1 text-white mt-1">Reserve a live slot (IST)</h3>
            </div>
            <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-[#D4DFF7] inline-flex items-center gap-1.5">
              <Clock size={14} weight="bold" className="text-[#38CFEA]" />
              <span>45 mins</span>
            </span>
          </div>

          <form onSubmit={handleReserve} noValidate className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#D4DFF7] inline-flex items-center gap-1.5">
                  <Calendar size={14} weight="bold" className="text-[#38CFEA]" />
                  <span>Select date</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowMoreDays((v) => !v)}
                  className="font-semibold text-[#38CFEA] hover:underline"
                >
                  {showMoreDays ? "Show fewer days" : "More days"}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {days.map((d) => {
                  const active = selectedDay === d.label;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDay(d.label)}
                      className={`min-h-[42px] px-3 rounded-xl text-xs font-medium border text-left transition-colors ${
                        active
                          ? "bg-[#215AEF] text-white border-[#2F6BFF]"
                          : "bg-white/[0.05] text-[#D4DFF7] border-white/[0.12] hover:border-[#38CFEA]/40"
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#D4DFF7] block">
                Select time (IST)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {demoTimeSlots.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`min-h-[42px] rounded-xl font-mono text-xs font-semibold border transition-colors tabular-nums ${
                        active
                          ? "bg-[#38CFEA]/20 text-[#38CFEA] border-[#38CFEA]/50"
                          : "bg-white/[0.05] text-white border-white/[0.12] hover:border-white/30"
                      }`}
                    >
                      {slot} IST
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="home-demo-program" className="text-xs font-semibold text-[#D4DFF7] block">
                Program of interest (47 programs)
              </label>
              <select
                id="home-demo-program"
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full min-h-[46px] px-3 rounded-xl bg-[#040816]/85 border border-white/[0.14] text-base sm:text-xs font-medium text-white focus:outline-none focus:border-[#38CFEA]"
              >
                <optgroup label="Short Programs (22)" className="bg-[#040816] text-white">
                  {allPrograms
                    .filter((p) => p.kind === "short")
                    .map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name} ({p.smartFee})
                      </option>
                    ))}
                </optgroup>
                <optgroup label="Advanced Diplomas (13)" className="bg-[#040816] text-white">
                  {allPrograms
                    .filter((p) => p.kind === "diploma")
                    .map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="B.Voc Degrees (12)" className="bg-[#040816] text-white">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                placeholder="Your full name"
                aria-label="Full name"
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#040816]/85 border border-white/[0.14] text-white text-base sm:text-xs placeholder:text-[#94A3C4] focus:outline-none focus:border-[#38CFEA]"
              />
              <input
                type="tel"
                value={learnerPhone}
                onChange={(e) => setLearnerPhone(e.target.value)}
                placeholder="10 digit WhatsApp number"
                aria-label="Mobile number"
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#040816]/85 border border-white/[0.14] text-white text-base sm:text-xs font-mono placeholder:text-[#94A3C4] focus:outline-none focus:border-[#38CFEA]"
              />
            </div>

            {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}

            <button
              type="submit"
              className="btn-electric min-h-[48px] w-full text-sm inline-flex items-center justify-center gap-2"
            >
              <WhatsappLogo size={18} weight="fill" />
              <span>Send slot request on WhatsApp ({selectedSlot} IST)</span>
            </button>

            <div className="text-center pt-1">
              <Link
                href="/book-demo"
                className="text-xs text-[#94A3C4] hover:text-white underline inline-flex items-center gap-1"
              >
                <span>Open full booking page</span>
                <ArrowRight size={12} weight="bold" />
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
