"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, WhatsappLogo } from "@phosphor-icons/react";
import { allPrograms } from "@/lib/programs";
import { submitLead } from "@/lib/submitLead";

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

const journeyPhases = [
  {
    step: "01",
    title: "Free demo class",
    desc: "Attend a 45 minute live session with a mentor and inspect how we teach before you pay anything.",
  },
  {
    step: "02",
    title: "Counselling and plan",
    desc: "An academic counsellor maps the right program, format (Smart or Advance), and EMI option to your goals.",
  },
  {
    step: "03",
    title: "Learn by building",
    desc: "Live mentored classes, 1 year LMS access, and production capstones reviewed for your portfolio.",
  },
  {
    step: "04",
    title: "Placement support",
    desc: "ATS ready resume, LinkedIn strategy, mock interviews, and introductions to 200+ hiring partners.",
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
  const [statusMessage, setStatusMessage] = useState("");

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    const progObj = allPrograms.find((p) => p.slug === selectedProgram);
    submitLead({
      name: learnerName.trim() || "Learner",
      phone: learnerPhone.trim(),
      program: progObj?.name || selectedProgram,
      demoDay: selectedDay,
      demoSlot: `${selectedSlot} IST`,
      source: "book-demo",
    });
    setStatusMessage(`Opening WhatsApp to confirm your ${selectedSlot} IST demo for ${selectedDay}.`);
  };

  return (
    <section
      aria-label="How it works and free live demo slot picker"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-b border-line"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: 4 Steps */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-2">
              How it works
            </span>
            <h2 className="heading-2 text-brand-navy">
              From <span className="highlight-word">first call</span> to first offer
            </h2>
            <p className="body-3 text-slate mt-2 prose-justify">
              Four structured steps designed to validate your interest in a free live session before guiding you all the way into interview drives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {journeyPhases.map((phase) => (
              <div
                key={phase.step}
                className="p-5 rounded-2xl border border-line bg-surface-subtle space-y-2"
              >
                <span className="font-mono text-lg font-bold text-brand-primary tabular-nums block">
                  {phase.step}
                </span>
                <h3 className="title-4 font-bold text-brand-navy">{phase.title}</h3>
                <p className="body-4 text-slate leading-relaxed prose-justify">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Free Demo Slot Picker */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-brand-navy text-white border border-brand-primary/40 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-bold text-brand-accent block">
                Free 45 minute live session
              </span>
              <h3 className="title-2 font-bold text-white mt-0.5">
                Pick a live demo slot (IST)
              </h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-[#E6EAF5] inline-flex items-center gap-1.5">
              <Clock size={13} weight="bold" className="text-brand-accent" />
              <span>45 mins</span>
            </span>
          </div>

          <form onSubmit={handleReserve} className="space-y-4">
            {/* Day Selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#CAD2E8] flex items-center gap-1.5">
                  <Calendar size={14} weight="bold" className="text-brand-accent" />
                  <span>Select day</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowMoreDays((v) => !v)}
                  className="text-xs font-bold text-brand-accent hover:underline"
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
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-bold border text-left transition-colors ${
                        active
                          ? "bg-brand-accent text-brand-navy border-brand-accent"
                          : "bg-surface-dark-card text-white border-surface-dark-border hover:border-white/40"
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
              <span className="text-xs font-bold text-[#CAD2E8] block">
                Select time slot (IST)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {demoTimeSlots.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`min-h-[42px] rounded-xl font-mono text-xs font-bold border transition-colors tabular-nums ${
                        active
                          ? "bg-white text-brand-navy border-white"
                          : "bg-surface-dark-card text-white border-surface-dark-border hover:border-white/40"
                      }`}
                    >
                      {slot} IST
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grouped Program Selector */}
            <div className="space-y-1.5">
              <label htmlFor="demo-slot-program" className="text-xs font-bold text-[#CAD2E8] block">
                Program of interest
              </label>
              <select
                id="demo-slot-program"
                value={selectedProgram}
                onChange={(e) => setSelectedProgram(e.target.value)}
                className="w-full min-h-[46px] px-3 rounded-xl bg-surface-dark-card border border-surface-dark-border text-base sm:text-xs font-medium text-white focus:outline-none focus:border-brand-accent"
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
                <optgroup label="Advanced Diplomas (13)">
                  {allPrograms
                    .filter((p) => p.kind === "diploma")
                    .map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                </optgroup>
                <optgroup label="B.Voc Degrees (12)">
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
                required
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                placeholder="Your full name"
                aria-label="Full name"
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-white text-brand-navy text-base sm:text-xs font-medium placeholder:text-slate/70"
              />
              <input
                type="tel"
                required
                value={learnerPhone}
                onChange={(e) => setLearnerPhone(e.target.value)}
                placeholder="10 digit mobile"
                aria-label="Mobile number"
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-white text-brand-navy text-base sm:text-xs font-mono placeholder:text-slate/70"
              />
            </div>

            <button
              type="submit"
              className="btn-sun min-h-[48px] w-full font-bold text-sm inline-flex items-center justify-center gap-2"
            >
              <WhatsappLogo size={18} weight="fill" className="text-brand-navy" />
              <span>Send slot request on WhatsApp ({selectedSlot} IST)</span>
            </button>

            {statusMessage && (
              <p className="text-xs text-brand-accent font-medium text-center">
                {statusMessage}
              </p>
            )}

            <div className="text-center pt-1">
              <Link
                href="/book-demo"
                className="text-xs text-[#CAD2E8] hover:text-white underline inline-flex items-center gap-1"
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
