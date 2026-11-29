"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircleIcon, SparkleIcon, ArrowRightIcon } from "./Icons";

const journeySteps = [
  {
    stepNumber: "01",
    title: "Attend a free demo class",
    description:
      "Join a live 45 minute preview session led by a senior industry architect. Experience our interactive code environment and ask technical questions directly.",
    highlight: "Live interactive class preview",
    tag: "Day 1",
  },
  {
    stepNumber: "02",
    title: "Counselling and career plan",
    description:
      "Meet 1 on 1 with an academic advisor. Analyze your previous qualification, choose between Smart or Advance learning formats, and lock in your class schedule.",
    highlight: "Personalized syllabus roadmap",
    tag: "Day 2",
  },
  {
    stepNumber: "03",
    title: "Learn by building",
    description:
      "Engage in 40+ to 60+ live instructor hours, collaborate on production repositories, complete weekly capstones, and master verified tool stacks.",
    highlight: "Real world capstone portfolio",
    tag: "Month 1 to 6",
  },
  {
    stepNumber: "04",
    title: "Placement support and hiring",
    description:
      "Undergo mock technical screens, build an ATS friendly resume, optimize your LinkedIn profile, and interview with our 200+ hiring partner companies.",
    highlight: "3 guaranteed interviews in Advance track",
    tag: "Career launch",
  },
];

const availableDays = [
  { id: "today", label: "Today", date: "Upcoming slot" },
  { id: "tomorrow", label: "Tomorrow", date: "Evening batch" },
  { id: "saturday", label: "Saturday", date: "Weekend batch" },
  { id: "sunday", label: "Sunday", date: "Weekend batch" },
];

const availableTimes = ["11:00 AM", "03:00 PM", "06:00 PM", "08:00 PM"];

const b7Ease = [0.22, 1, 0.36, 1];

export default function LearningJourney() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedDay, setSelectedDay] = useState("today");
  const [selectedTime, setSelectedTime] = useState("06:00 PM");
  const [isBooked, setIsBooked] = useState(false);

  return (
    <section id="journey" aria-label="Learning journey from demo to placement" className="py-24 px-4 sm:px-6 bg-[#000000] border-t border-[#272727]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-brand-cyan" />
            <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
              Structured career pathway
            </span>
          </div>
          <h2 className="heading-2 text-white">
            From first call to first offer
          </h2>
          <p className="body-3 text-neutral-400 mt-3 text-pretty">
            A guided four step progression designed to turn motivated learners into confident, hire ready engineering and business professionals.
          </p>
        </div>

        {/* Interactive 2 Column Journey Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Progress Line + Four Steps Navigation */}
          <div className="lg:col-span-6 relative">
            {/* Background Track Line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-[#272727] hidden sm:block" />

            {/* Filled Active Line with scaleY */}
            <div
              className="absolute left-6 top-6 w-0.5 bg-brand-accent hidden sm:block origin-top transition-transform duration-500 ease-b7"
              style={{
                height: "calc(100% - 48px)",
                transform: `scaleY(${activeStep / (journeySteps.length - 1)})`,
              }}
            />

            <div className="space-y-6">
              {journeySteps.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.stepNumber}
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 relative flex items-start gap-5 focus:outline-none focus:ring-2 focus:ring-brand-accent ${
                      isActive
                        ? "bg-[#181818] border-[#313131] shadow-xl"
                        : "bg-[#181818]/40 border-[#272727] hover:bg-[#181818]/70"
                    }`}
                  >
                    {/* Step indicator node */}
                    <div
                      className={`w-12 h-12 rounded-xl shrink-0 flex items-center justify-center font-mono font-bold text-sm transition-colors ${
                        isActive
                          ? "bg-brand-accent text-white shadow-lg"
                          : "bg-[#272727] text-neutral-400"
                      }`}
                    >
                      {step.stepNumber}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="caption-4 font-mono uppercase tracking-wider text-brand-cyan">
                          {step.tag}
                        </span>
                        {isActive && (
                          <span className="caption-5 px-2 py-0.5 rounded bg-brand-deep text-brand-cyan border border-brand-accent/30 font-medium">
                            Current phase
                          </span>
                        )}
                      </div>
                      <h3 className="title-3 text-white mb-2 leading-snug">
                        {step.title}
                      </h3>
                      <p className="body-4 text-neutral-400 text-pretty">
                        {step.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Stage / Demo Class Slot Picker */}
          <div className="lg:col-span-6 sticky top-28" id="demo-class">
            <div className="rounded-2xl bg-[#181818] border border-[#272727] p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#272727]">
                <div>
                  <span className="caption-4 font-mono uppercase text-brand-cyan block">
                    Interactive component
                  </span>
                  <h3 className="title-2 text-white">
                    Book your free 45 minute demo
                  </h3>
                </div>
                <div className="w-9 h-9 rounded-full bg-[#272727] flex items-center justify-center text-emerald-400">
                  <CheckCircleIcon className="w-5 h-5" />
                </div>
              </div>

              {isBooked ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircleIcon className="w-8 h-8" />
                  </div>
                  <h4 className="title-3 text-white">Demo slot reserved</h4>
                  <p className="body-4 text-neutral-300 max-w-sm mx-auto">
                    We reserved your session for <span className="text-white font-medium">{selectedDay.toUpperCase()}</span> at <span className="text-white font-medium">{selectedTime} IST</span>. Our advisor will share the Google Meet link via WhatsApp.
                  </p>
                  <button
                    onClick={() => setIsBooked(false)}
                    className="button-sm bg-[#272727] hover:bg-[#313131] text-white rounded-lg mt-2"
                  >
                    Change session slot
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Day Tabs */}
                  <div>
                    <label className="caption-3 uppercase tracking-wider text-neutral-400 font-semibold block mb-3">
                      Select upcoming day (IST)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {availableDays.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setSelectedDay(d.id)}
                          className={`p-3 rounded-xl border text-left transition-all focus:outline-none focus:ring-1 focus:ring-brand-accent ${
                            selectedDay === d.id
                              ? "bg-brand-deep border-brand-accent text-white"
                              : "bg-[#1F1F1F] border-[#272727] text-neutral-400 hover:text-white"
                          }`}
                        >
                          <span className="title-5 block text-white">{d.label}</span>
                          <span className="caption-5 text-neutral-400 block">{d.date}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time Chips */}
                  <div>
                    <label className="caption-3 uppercase tracking-wider text-neutral-400 font-semibold block mb-3">
                      Select session time slot
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {availableTimes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTime(t)}
                          className={`py-2.5 px-3 rounded-xl border text-center font-mono text-xs font-medium transition-all focus:outline-none focus:ring-1 focus:ring-brand-accent ${
                            selectedTime === t
                              ? "bg-brand-accent border-brand-accent text-white shadow-md"
                              : "bg-[#1F1F1F] border-[#272727] text-neutral-300 hover:border-[#313131]"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Program Selector Hint */}
                  <div className="p-3.5 rounded-xl bg-[#1F1F1F] border border-[#272727] flex items-center justify-between text-xs text-neutral-300">
                    <span>Selected: 45 min live practical intro</span>
                    <span className="font-mono text-emerald-400">100% free</span>
                  </div>

                  {/* Action CTA */}
                  <div className="space-y-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsBooked(true)}
                      className="w-full button-lg bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl shadow-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-brand-accent"
                    >
                      Confirm demo reservation ({selectedTime})
                    </button>
                    <p className="caption-4 text-center text-neutral-500">
                      No payment card required. Immediate confirmation via WhatsApp and email.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
