"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { Reveal } from "@/components/motion/MotionPrimitives";

const industryPartners = [
  { name: "LT Supercom", logo: "/img/logos/lt-supercom.webp" },
  { name: "Dream Space", logo: "/img/logos/dream-space.webp" },
  { name: "Fest Go", logo: "/img/logos/fest-go.webp" },
  { name: "HM", logo: "/img/logos/hm.webp" },
  { name: "Oodkind", logo: "/img/logos/oodkind.webp" },
  { name: "Sofzenix", logo: "/img/logos/sofzenix.webp" },
  { name: "Vastu Neenv", logo: "/img/logos/vastu-neenv.webp" },
  { name: "Vault Sphere", logo: "/img/logos/vault-sphere.webp" },
  { name: "Konis", logo: "/img/logos/konis.webp" },
  { name: "MBCC", logo: "/img/logos/mbcc.webp" },
  { name: "Richwaves", logo: "/img/logos/richwaves.webp" },
  { name: "Seeko Biotics", logo: "/img/logos/seeko-biotics.webp" },
  { name: "Technopoints", logo: "/img/logos/technopoints.webp" },
  { name: "Worldwide", logo: "/img/logos/worldwide.webp" },
];

export default function PartnersWeWorkWithSection() {
  return (
    <section
      aria-label="Partners We Work With"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F5F7FB] text-[#101B35] border-b border-[#E5E9F0] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2855C5] block">
              Institutional &amp; Industry Network
            </span>
            <h2 className="heading-1 text-[#101B35]">Our Academic &amp; Industry Partners</h2>
            <p className="body-3 text-[#596579]">
              Hiring organisations and academic MOU collaborators supporting live project reviews and placement coordination.
            </p>
          </div>

          <Link
            href="/collaborations"
            className="text-sm font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>View academic MOUs</span>
            <ArrowRight size={15} weight="bold" />
          </Link>
        </Reveal>

        {/* Right-to-left continuous partner logo scroll */}
        <div className="lt-logo-marquee-viewport relative overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 bg-gradient-to-r from-[#F5F7FB] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 bg-gradient-to-l from-[#F5F7FB] to-transparent z-10"
          />

          <div
            className="lt-logo-marquee-track gap-3.5 sm:gap-4"
            style={{ animationDuration: "42s" }}
          >
            {industryPartners.map((partner) => (
              <div
                key={`a-${partner.name}`}
                title={partner.name}
                className="w-40 sm:w-44 h-20 px-4 rounded-xl bg-white border border-[#E5E9F0] flex items-center justify-center shrink-0 transition-colors hover:border-[#2855C5]/45"
              >
                <Image
                  src={partner.logo}
                  alt={`${partner.name} official logo`}
                  width={100}
                  height={36}
                  className="max-h-8 w-auto object-contain"
                />
              </div>
            ))}
            {industryPartners.map((partner) => (
              <div
                key={`b-${partner.name}`}
                aria-hidden="true"
                className="w-40 sm:w-44 h-20 px-4 rounded-xl bg-white border border-[#E5E9F0] flex items-center justify-center shrink-0 transition-colors hover:border-[#2855C5]/45"
              >
                <Image
                  src={partner.logo}
                  alt=""
                  width={100}
                  height={36}
                  className="max-h-8 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
