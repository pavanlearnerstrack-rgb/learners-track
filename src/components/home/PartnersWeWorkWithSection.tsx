"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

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
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F5F7FB] text-[#101B35] border-b border-[#E5E9F0]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2855C5] block">
              Institutional &amp; Industry Network
            </span>
            <h2 className="heading-1 text-[#101B35]">Partners We Work With</h2>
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

        <StaggerGroup className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3.5">
          {industryPartners.map((partner) => (
            <StaggerItem key={partner.name}>
              <div
                title={partner.name}
                className="h-20 px-4 rounded-xl bg-white border border-[#E5E9F0] flex flex-col items-center justify-center gap-1 transition-all duration-200 hover:border-[#2855C5]/45 hover:-translate-y-0.5"
              >
                <Image
                  src={partner.logo}
                  alt={`${partner.name} official logo`}
                  width={100}
                  height={36}
                  className="max-h-8 w-auto object-contain"
                />
                <span className="sr-only">{partner.name}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
