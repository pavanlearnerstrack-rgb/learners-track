"use client";

import React from "react";
import Image from "next/image";

const alumniLogos = [
  { name: "Meta", src: "/img/logos/meta.svg" },
  { name: "Google", src: "/img/logos/google.svg" },
  { name: "TCS", src: "/img/logos/tcs.svg" },
  { name: "Infosys", src: "/img/logos/infosys.svg" },
  { name: "IBM", src: "/img/logos/ibm.svg" },
  { name: "Amazon", src: "/img/logos/amazon.svg" },
  { name: "Wipro", src: "/img/logos/wipro.svg" },
  { name: "Cisco", src: "/img/logos/cisco.svg" },
];

export default function ProofStrip() {
  // Duplicate list to achieve continuous seamless loop
  const duplicatedLogos = [...alumniLogos, ...alumniLogos, ...alumniLogos];

  return (
    <section aria-label="Alumni employment companies" className="py-12 bg-[#000000] border-y border-[#272727] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center">
        <p className="caption-2 uppercase tracking-widest text-neutral-400 font-medium">
          Learners Track alumni work at leading technology and enterprise organisations
        </p>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative w-full overflow-hidden marquee-container">
        {/* Soft edge masking using solid flat background fade */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-[#000000] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-[#000000] to-transparent" />

        <div className="animate-marquee flex items-center gap-12 sm:gap-16">
          {duplicatedLogos.map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity duration-200 shrink-0 h-10 w-32"
            >
              <Image
                src={logo.src}
                alt={`${logo.name} alumni employer logo`}
                width={120}
                height={28}
                className="max-h-7 w-auto object-contain brightness-90 hover:brightness-100 transition-all"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
