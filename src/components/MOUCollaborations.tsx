"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCapIcon, ArrowRightIcon } from "./Icons";

const mouColleges = [
  {
    name: "VCET Hyderabad",
    fullTitle: "Vardhaman College of Engineering and Technology",
    city: "Hyderabad, Telangana",
    scope: "Centers of Excellence in Full Stack and Generative AI",
    initials: "VCET",
  },
  {
    name: "Narayana Engineering College",
    fullTitle: "Narayana Engineering College",
    city: "Nellore, Andhra Pradesh",
    scope: "Advanced Technical Internships and Industry Skill Labs",
    initials: "NECN",
  },
  {
    name: "AIMS Degree College for Women",
    fullTitle: "AIMS Degree College for Women",
    city: "Hyderabad, Telangana",
    scope: "Women in Technology Career Launch and Corporate Placement",
    initials: "AIMS",
  },
  {
    name: "Anaya Degree College",
    fullTitle: "Anaya Degree College",
    city: "Regional Campus",
    scope: "B.Voc Degree Integration and Vocational Credential Stacks",
    initials: "ADC",
  },
];

const b7Ease = [0.22, 1, 0.36, 1];

export default function MOUCollaborations() {
  return (
    <section aria-label="Academic MOU institutional collaborations" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] mb-4">
            <GraduationCapIcon className="w-3.5 h-3.5 text-brand-cyan" />
            <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
              Academic alliances
            </span>
          </div>
          <h2 className="heading-2 text-white">
            Institutional MOU collaborations
          </h2>
          <p className="body-3 text-neutral-400 mt-2 max-w-xl">
            Active memorandums of understanding with leading collegiate engineering and degree campuses across the region.
          </p>
        </div>

        <Link
          href="/collaborations"
          className="button-sm bg-[#181818] hover:bg-[#272727] text-white border border-[#272727] rounded-xl shrink-0 gap-2 font-medium"
        >
          <span>View all partnerships</span>
          <ArrowRightIcon className="w-3.5 h-3.5 text-brand-cyan" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mouColleges.map((college, idx) => (
          <motion.div
            key={college.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08, ease: b7Ease }}
            className="group rounded-2xl bg-[#181818] border border-[#272727] p-6 hover:bg-[#1F1F1F] hover:border-[#313131] transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#272727] border border-[#313131] flex items-center justify-center text-brand-cyan font-mono font-bold text-sm">
                  {college.initials}
                </div>
                <span className="caption-5 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                  Active MOU
                </span>
              </div>

              <h3 className="title-3 text-white group-hover:text-brand-cyan transition-colors mb-1 leading-snug">
                {college.name}
              </h3>
              <p className="caption-3 text-neutral-400 mb-4">{college.city}</p>
              <p className="body-5 text-neutral-300">{college.scope}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#272727] flex items-center justify-between text-xs text-neutral-500">
              <span>Campus Partner</span>
              <span className="text-brand-cyan font-medium group-hover:translate-x-1 transition-transform">
                Read MOU →
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
