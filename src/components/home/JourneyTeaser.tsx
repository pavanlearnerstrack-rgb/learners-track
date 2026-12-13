"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calendar, Clock, WhatsappLogo, ArrowRight } from "@phosphor-icons/react";
import { allPrograms } from "@/lib/programs";
import { submitLead } from "@/lib/submitLead";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const steps = [
  {
    num: "01",
    title: "Free 45 min live demo",
    desc: "Attend a practical session at 11:00, 15:00, 18:00, or 20:00 IST with senior mentors.",
  },
  {
    num: "02",
    title: "Counselling and plan",
    desc: "Compare Smart, Advance, Advanced Diploma, or B.Voc eligibility and EMI availability.",
  },
  {
    num: "03",
    title: "Learn by building",
    desc: "Complete live project sprints backed by 1 year of LMS access and code reviews.",
  },
  {
    num: "04",
    title: "Placement support",
    desc: "ATS friendly resume tuning, mock technical interviews, and 200+ hiring partner access.",
  },
];

const demoSlots = ["11:00", "15:00", "18:00", "20:00"] as const;

function buildUpcomingDays(count: number) {
  const days: { id: string; label: string }[] = [];
  const fmt = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short" });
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

export default function JourneyTeaser() {
  const [showMoreDays, setShowMoreDays] = useState(false);
  const days = useMemo(() => buildUpcomingDays(showMoreDays ? 6 : 3), [showMoreDays]);
  const [selectedDay, setSelectedDay] = useState(() => buildUpcomingDays(3)[0].label);
  const [selectedSlot, setSelectedSlot] = useState<string>("18:00");
  const [selectedProgram, setSelectedProgram] = useState("full-stack-web-development");
  const [mobile, setMobile] = useState("");
  const [notice, setNotice] = useState("");

  const handleBookSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = mobile.replace(/\D/g, "").replace(/^91/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      setNotice("Enter a valid 10 digit mobile number.");
      return;
    }
    const progObj = allPrograms.find((p) => p.slug === selectedProgram);
    submitLead({
      source: "book-demo",
      phone: digits,
      program: progObj?.name || selectedProgram,
      demoDay: selectedDay,
      demoSlot: `${selectedSlot} IST`,
    });
    setNotice(`Continue on WhatsApp to send your ${selectedSlot} IST demo request (${selectedDay}).`);
  };

  return (
    <section
      aria-label="Learner journey and free demo booking"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-[#E6EAF1]"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Numbered 4-Step Editorial Sequence */}
        <Reveal className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <EyebrowTag>How Admissions Work</EyebrowTag>
            <h2 className="heading-1 text-[#101B35]">
              From free demo to career transition
            </h2>
            <p className="body-3 text-[#596579]">
              A transparent, structured progression before and after enrolment.
            </p>
          </div>

          <ol className="divide-y divide-[#E6EAF1] border-t border-b border-[#E6EAF1]">
            {steps.map((s) => (
              <li key={s.num} className="py-4 flex items-start gap-4">
                <span className="text-sm font-bold text-[#2855C5] shrink-0 pt-0.5 tabular-nums">
                  {s.num}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#101B35]">{s.title}</h3>
                  <p className="text-xs text-[#596579] mt-1 leading-relaxed">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        {/* Right: Clean Compact Demo Slot Scheduler */}
        <div className="lg:col-span-7 editorial-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E6EAF1]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5] block">
                45 Minute Live Mentor Session
              </span>
              <h3 className="title-2 text-[#101B35] mt-0.5">Reserve a free demo slot</h3>
            </div>
            <Link
              href="/book-demo"
              className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1"
            >
              <span>Open full booking page</span>
              <ArrowRight size={12} weight="bold" />
            </Link>
          </div>

          <form onSubmit={handleBookSlot} noValidate className="space-y-5">
            {/* Dates */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#101B35] flex items-center gap-1.5">
                  <Calendar size={14} weight="bold" className="text-[#2855C5]" />
                  <span>Select date</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowMoreDays((v) => !v)}
                  className="text-xs font-semibold text-[#2855C5] hover:underline"
                >
                  {showMoreDays ? "Fewer days" : "More days"}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {days.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDay(d.label)}
                    className={cn(
                      "min-h-[44px] px-3 py-2 rounded-lg text-xs font-semibold border transition-colors text-left",
                      selectedDay === d.label
                        ? "bg-[#101B35] text-white border-[#101B35]"
                        : "bg-[#F6F8FC] text-[#101B35] border-[#E6EAF1] hover:border-[#CBD5E6]"
                    )}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* IST Time Slots */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#101B35] flex items-center gap-1.5">
                <Clock size={14} weight="bold" className="text-[#2855C5]" />
                <span>Select IST time slot (45 mins)</span>
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {demoSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={cn(
                      "min-h-[44px] rounded-lg text-xs font-semibold border transition-colors tabular-nums",
                      selectedSlot === slot
                        ? "bg-[#2855C5] text-white border-[#2855C5]"
                        : "bg-[#F6F8FC] text-[#101B35] border-[#E6EAF1] hover:border-[#CBD5E6]"
                    )}
                  >
                    {slot} IST
                  </button>
                ))}
              </div>
            </div>

            {/* 47 Program Dropdown + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="home-demo-program" className="text-xs font-semibold text-[#101B35] block">
                  Program (all 47)
                </label>
                <select
                  id="home-demo-program"
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value)}
                  className="w-full h-12 px-3 rounded-lg bg-white border border-[#D8DFEC] text-base sm:text-xs font-medium text-[#101B35] focus:outline-none focus:border-[#2855C5]"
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
                          {p.name} ({p.smartFee})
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

              <div className="space-y-1.5">
                <label htmlFor="home-demo-phone" className="text-xs font-semibold text-[#101B35] block">
                  WhatsApp mobile number
                </label>
                <input
                  id="home-demo-phone"
                  type="tel"
                  autoComplete="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="10 digit mobile number"
                  className="w-full h-12 px-3.5 rounded-lg bg-white border border-[#D8DFEC] text-base sm:text-xs text-[#101B35] placeholder:text-[#7A869B] focus:outline-none focus:border-[#2855C5] tabular-nums"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary min-h-[48px] w-full text-xs sm:text-sm inline-flex items-center justify-center gap-2"
            >
              <WhatsappLogo size={17} weight="fill" />
              <span>Book {selectedSlot} IST demo on WhatsApp</span>
            </button>

            {notice && (
              <p className="text-xs text-[#2855C5] text-center font-medium">{notice}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
