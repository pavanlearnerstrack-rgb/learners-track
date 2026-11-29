"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircleIcon, SparkleIcon, ShieldCheckIcon, UsersIcon } from "./Icons";

const benefitsList = [
  {
    title: "Live mentor led practical sessions",
    description: "Learn directly from senior industry engineers and architects with real time screen sharing, live code debugging, and actionable feedback.",
    tag: "High touch",
    span: "col-span-1 md:col-span-2",
  },
  {
    title: "1 year complete LMS access",
    description: "Revisit all lecture recordings, class notes, capstone project guidelines, and curated code repositories whenever you need them.",
    tag: "Self paced revision",
    span: "col-span-1",
  },
  {
    title: "3 guaranteed interview drives",
    description: "Advance Learning cohorts receive direct interview referrals through our network of 200+ partner companies across India.",
    tag: "Placement focus",
    span: "col-span-1",
  },
  {
    title: "Verifiable university aligned certificates",
    description: "Receive tamper proof digital credentials backed by Manipur International University and industry partners, with instant verification via ID or QR code.",
    tag: "Official credentials",
    span: "col-span-1 md:col-span-2",
  },
  {
    title: "Round the clock academic support",
    description: "Get prompt answers to your code queries, lab issues, and resume questions through our dedicated mentor channels and community study rooms.",
    tag: "Always accessible",
    span: "col-span-1",
  },
  {
    title: "ATS friendly resume and interview prep",
    description: "Transform your profile with professional portfolio audits, mock technical whiteboard interviews, and tailored LinkedIn strategy.",
    tag: "Career launchpad",
    span: "col-span-1 md:col-span-2",
  },
];

const studentGuarantees = [
  {
    title: "Top class practical training",
    detail: "40+ to 60+ live instructor hours with hands on engineering projects rather than passive video lectures.",
  },
  {
    title: "Round the clock support",
    detail: "Dedicated teaching assistants and community rooms to unblock your code roadblocks at any hour.",
  },
  {
    title: "100% job assistance",
    detail: "Dedicated placement cell connecting your portfolio directly with active tech recruiters.",
  },
];

const b7Ease = [0.22, 1, 0.36, 1];

export default function BenefitsBento() {
  return (
    <section aria-label="Why learners choose Learners Track" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] mb-4">
          <SparkleIcon className="w-3.5 h-3.5 text-brand-cyan" />
          <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
            Core advantages
          </span>
        </div>
        <h2 className="heading-2 text-white">
          Why learners choose us
        </h2>
        <p className="body-3 text-neutral-400 mt-3 text-pretty">
          Every facet of our curriculum and mentorship is engineered to eliminate doubt and accelerate your career transition.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {benefitsList.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: b7Ease }}
            className={`rounded-2xl bg-[#181818] border border-[#272727] p-8 flex flex-col justify-between hover:bg-[#1F1F1F] hover:border-[#313131] transition-all group ${item.span}`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="caption-4 font-mono uppercase tracking-wider text-brand-cyan">
                  {item.tag}
                </span>
                <span className="w-2 h-2 rounded-full bg-brand-accent/50 group-hover:bg-brand-accent transition-colors" />
              </div>
              <h3 className="title-2 text-white mb-3 group-hover:text-brand-cyan transition-colors">
                {item.title}
              </h3>
              <p className="body-4 text-neutral-400 text-pretty">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* "What Every Student Gets" 3 Pillar Bar */}
      <div className="rounded-2xl bg-[#131209] border border-[#272727] p-8 sm:p-10">
        <div className="mb-6">
          <span className="caption-4 font-mono uppercase text-amber-300 block">The Learners Track promise</span>
          <h3 className="title-2 text-white">What every student gets</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-[#272727]">
          {studentGuarantees.map((g) => (
            <div key={g.title} className="space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <h4 className="title-4 text-white">{g.title}</h4>
              </div>
              <p className="body-4 text-neutral-400 pl-6 text-pretty">{g.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
