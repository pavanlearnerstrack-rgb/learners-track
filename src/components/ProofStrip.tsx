"use client";

import React from "react";
import Image from "next/image";

const alumniLogos = [
  { name: "Meta", src: "/img/logos/meta-logo.webp" },
  { name: "Google", src: "/img/logos/google-logo.webp" },
  { name: "TCS", src: "/img/logos/tcs-logo.webp" },
  { name: "Infosys", src: "/img/logos/infosys-logo.webp" },
  { name: "IBM", src: "/img/logos/ibm-logo.webp" },
  { name: "Amazon", src: "/img/logos/amazon-logo.webp" },
  { name: "Wipro", src: "/img/logos/wipro-logo.webp" },
  { name: "Cisco", src: "/img/logos/cisco-logo.webp" },
];

const hiringPartners = [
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

export default function ProofStrip() {
  const dupAlumni = [...alumniLogos, ...alumniLogos, ...alumniLogos];
  const dupPartners = [...hiringPartners, ...hiringPartners, ...hiringPartners];

  return (
    <section aria-label="Alumni employment companies" className="py-14 bg-[#FAFBFD] border-b border-[#E3E7F1] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center">
        <p className="caption-2 uppercase tracking-widest text-[#555F80] font-bold">
          Our alumni work at leading technology and enterprise organisations
        </p>
      </div>

      {/* Row 1: Alumni Logos Moving Left */}
      <div className="relative w-full overflow-hidden marquee-container mb-6">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#FAFBFD] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#FAFBFD] to-transparent" />

        <div className="animate-marquee flex items-center gap-12 sm:gap-16">
          {dupAlumni.map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity duration-200 shrink-0 h-10 w-28"
            >
              <Image
                src={logo.src}
                alt={`${logo.name} alumni employer logo`}
                width={110}
                height={36}
                className="max-h-8 w-auto object-contain transition-all"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Partner Network Moving in Reverse Direction (Right) */}
      <div className="relative w-full overflow-hidden marquee-container">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#FAFBFD] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#FAFBFD] to-transparent" />

        <div className="animate-marquee-reverse flex items-center gap-4">
          {dupPartners.map((partner, index) => (
            <div
              key={`${partner}-${index}`}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E3E7F1] text-xs font-bold text-[#0A1540] shrink-0 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#FFD400]" />
              <span>{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
