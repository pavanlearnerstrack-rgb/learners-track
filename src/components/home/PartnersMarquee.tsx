import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

const partnerLogos = [
  { name: "Google", logo: "/img/logos/google-logo.webp" },
  { name: "Amazon", logo: "/img/logos/amazon-logo.webp" },
  { name: "Meta", logo: "/img/logos/meta-logo.webp" },
  { name: "IBM", logo: "/img/logos/ibm-logo.webp" },
  { name: "Cisco", logo: "/img/logos/cisco-logo.webp" },
  { name: "TCS", logo: "/img/logos/tcs-logo.webp" },
  { name: "Infosys", logo: "/img/logos/infosys-logo.webp" },
  { name: "Wipro", logo: "/img/logos/wipro-logo.webp" },
];

export default function PartnersMarquee() {
  return (
    <section
      aria-label="Partners we work with"
      className="py-12 sm:py-16 bg-[#FAFBFD] border-y border-[#E3E7F1] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center">
        <span className="caption-3 uppercase font-bold tracking-wider text-[#283B8E] block mb-1.5">
          Corporate Placement Network
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1540]">
          Partners we work with
        </h2>
        <p className="text-xs sm:text-sm text-[#555F80] max-w-xl mx-auto mt-1 leading-relaxed">
          Over 200+ leading technology corporations, product enterprises, and IT services firms recruit directly from our training cohorts.
        </p>
      </div>

      {/* Infinite Right-to-Left Scrolling Container */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Subtle Gradient Vignette Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAFBFD] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAFBFD] to-transparent z-10"
        />

        {/* Marquee Track: duplicated logos for seamless loop */}
        <div className="animate-marquee-rtl flex items-center gap-4 sm:gap-6 py-2">
          {/* First set of logos */}
          {partnerLogos.map((item, idx) => (
            <div
              key={`p1-${item.name}-${idx}`}
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-xl bg-white border border-[#E3E7F1] shadow-xs flex items-center justify-center gap-2 shrink-0 hover:border-[#283B8E] hover:shadow-sm transition-all"
            >
              <div className="relative w-20 sm:w-24 h-6 sm:h-7">
                <Image
                  src={item.logo}
                  alt={`${item.name} hiring partner`}
                  fill
                  sizes="100px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}

          {/* Second duplicate set for seamless infinite loop */}
          {partnerLogos.map((item, idx) => (
            <div
              key={`p2-${item.name}-${idx}`}
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-xl bg-white border border-[#E3E7F1] shadow-xs flex items-center justify-center gap-2 shrink-0 hover:border-[#283B8E] hover:shadow-sm transition-all"
            >
              <div className="relative w-20 sm:w-24 h-6 sm:h-7">
                <Image
                  src={item.logo}
                  alt={`${item.name} hiring partner`}
                  fill
                  sizes="100px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}

          {/* Third duplicate set to ensure seamless scroll on ultra-wide screens */}
          {partnerLogos.map((item, idx) => (
            <div
              key={`p3-${item.name}-${idx}`}
              className="h-12 sm:h-14 px-5 sm:px-6 rounded-xl bg-white border border-[#E3E7F1] shadow-xs flex items-center justify-center gap-2 shrink-0 hover:border-[#283B8E] hover:shadow-sm transition-all"
            >
              <div className="relative w-20 sm:w-24 h-6 sm:h-7">
                <Image
                  src={item.logo}
                  alt={`${item.name} hiring partner`}
                  fill
                  sizes="100px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Link */}
      <div className="text-center mt-6">
        <Link
          href="/jobs"
          className="text-xs font-bold text-[#283B8E] hover:underline inline-flex items-center gap-1.5"
        >
          <span>Explore complete 200+ corporate hiring network and placement drives</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
