"use client";

import React from "react";

const employerPartners = [
  "Dream Space",
  "Fest Go",
  "HM",
  "LT Supercom",
  "Oodkind",
  "Sofzenix",
  "Vastu Neenv",
  "Vault Sphere",
  "Konis",
  "MBCC",
  "Richwaves",
  "Seeko Biotics",
  "Technopoints",
  "Worldwide",
];

export default function EmployerMarquee() {
  const duplicatedEmployers = [...employerPartners, ...employerPartners, ...employerPartners];

  return (
    <section aria-label="Corporate hiring partner network" className="py-14 bg-[#000000] border-t border-[#272727] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center">
        <p className="caption-2 uppercase tracking-widest text-neutral-400 font-medium">
          Hiring network of 200+ partner technology companies and recruiters
        </p>
      </div>

      <div className="relative w-full overflow-hidden marquee-container">
        {/* Soft edge masking */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#000000] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#000000] to-transparent" />

        <div className="animate-marquee-reverse flex items-center gap-6">
          {duplicatedEmployers.map((company, index) => (
            <div
              key={`${company}-${index}`}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#181818] border border-[#272727] hover:border-[#313131] transition-all shrink-0"
            >
              <span className="w-2 h-2 rounded-full bg-brand-cyan" />
              <span className="text-sm font-semibold text-neutral-300 font-mono">
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
