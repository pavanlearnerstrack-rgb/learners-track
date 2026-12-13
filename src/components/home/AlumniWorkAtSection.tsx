"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { Reveal } from "@/components/motion/MotionPrimitives";

const alumniLogos = [
  { name: "Google", logo: "/img/logos/google-logo.webp" },
  { name: "Amazon", logo: "/img/logos/amazon-logo.webp" },
  { name: "Meta", logo: "/img/logos/meta-logo.webp" },
  { name: "IBM", logo: "/img/logos/ibm-logo.webp" },
  { name: "Cisco", logo: "/img/logos/cisco-logo.webp" },
  { name: "TCS", logo: "/img/logos/tcs-logo.webp" },
  { name: "Infosys", logo: "/img/logos/infosys-logo.webp" },
  { name: "Wipro", logo: "/img/logos/wipro-logo.webp" },
];

export default function AlumniWorkAtSection() {
  return (
    <section
      aria-label="Our Alumni Work At"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white text-[#101B35] border-b border-[#E5E9F0] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2855C5] block">
              Verified Career Outcomes
            </span>
            <h2 className="heading-1 text-[#101B35]">Our Alumni Work At</h2>
            <p className="body-3 text-[#596579]">
              Organisations where verified Learners Track alumni have transitioned into technical and business roles.
            </p>
          </div>

          <Link
            href="/jobs"
            className="text-sm font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>Explore placement support</span>
            <ArrowRight size={15} weight="bold" />
          </Link>
        </Reveal>

        {/* Right-to-left continuous logo scroll */}
        <div className="lt-logo-marquee-viewport relative overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-white to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-white to-transparent z-10"
          />

          <div className="lt-logo-marquee-track gap-4 sm:gap-5">
            {alumniLogos.map((item) => (
              <div
                key={`a-${item.name}`}
                className="w-44 sm:w-52 h-22 px-6 rounded-xl bg-[#F5F7FB] border border-[#E5E9F0] flex items-center justify-center shrink-0 transition-colors hover:border-[#2855C5]/40"
              >
                <Image
                  src={item.logo}
                  alt={`${item.name} logo`}
                  width={130}
                  height={44}
                  className="max-h-9 w-auto object-contain"
                />
              </div>
            ))}
            {alumniLogos.map((item) => (
              <div
                key={`b-${item.name}`}
                aria-hidden="true"
                className="w-44 sm:w-52 h-22 px-6 rounded-xl bg-[#F5F7FB] border border-[#E5E9F0] flex items-center justify-center shrink-0 transition-colors hover:border-[#2855C5]/40"
              >
                <Image
                  src={item.logo}
                  alt=""
                  width={130}
                  height={44}
                  className="max-h-9 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
