import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, CheckCircleIcon, BriefcaseIcon } from "@/components/Icons";

const topCompanies = [
  { name: "Google", logo: "/img/logos/google-logo.webp", type: "Tech Enterprise" },
  { name: "Amazon", logo: "/img/logos/amazon-logo.webp", type: "Cloud & E-Commerce" },
  { name: "Meta", logo: "/img/logos/meta-logo.webp", type: "AI & Platforms" },
  { name: "IBM", logo: "/img/logos/ibm-logo.webp", type: "Enterprise Cloud" },
  { name: "Cisco", logo: "/img/logos/cisco-logo.webp", type: "Networking & Security" },
  { name: "TCS", logo: "/img/logos/tcs-logo.webp", type: "Global IT Services" },
  { name: "Infosys", logo: "/img/logos/infosys-logo.webp", type: "Digital Transformation" },
  { name: "Wipro", logo: "/img/logos/wipro-logo.webp", type: "IT & Consulting" },
];

export default function PartnersTeaser() {
  return (
    <section
      aria-label="Hiring partner companies and university accreditation"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-b border-[#E3E7F1]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#283B8E]/10 border border-[#283B8E]/20 mb-3 text-[#283B8E] text-xs font-bold">
              <BriefcaseIcon className="w-4 h-4" />
              <span>200+ Corporate Hiring Partners</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A1540] leading-tight">
              Where our students and graduates get hired
            </h2>
            <p className="text-xs sm:text-base text-[#4A5568] mt-2 leading-relaxed">
              Our dedicated placement cell collaborates directly with leading technology enterprises, multinational product houses, and high-growth IT firms across Hyderabad, Bengaluru, and across India.
            </p>
          </div>

          <Link
            href="/jobs"
            className="btn-navy shrink-0 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl w-full sm:w-auto text-center self-start md:self-auto"
          >
            <span>View placement drives & jobs</span>
            <ArrowRightIcon className="w-4 h-4 text-[#FFDD00]" />
          </Link>
        </div>

        {/* Static Company Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {topCompanies.map((c) => (
            <div
              key={c.name}
              className="p-5 sm:p-6 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] hover:border-[#283B8E]/50 hover:bg-white transition-all shadow-sm flex flex-col items-center justify-center text-center gap-3 group"
            >
              <div className="relative w-28 sm:w-32 h-10 sm:h-12 flex items-center justify-center">
                <Image
                  src={c.logo}
                  alt={`${c.name} recruitment partner`}
                  fill
                  className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-200"
                />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0A1540] block">
                  {c.name}
                </span>
                <span className="text-[10px] text-[#718096]">
                  {c.type}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Academic & University Partner Lockup */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0A1540] via-[#101F58] to-[#0A1540] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 flex items-center justify-center shrink-0 shadow-md">
              <Image
                src="/brand/miu-seal.png"
                alt="Manipur International University Seal"
                width={56}
                height={56}
                className="w-12 h-12 object-contain"
              />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#FFDD00] block">
                Official University Degree Partner
              </span>
              <h3 className="text-base sm:text-xl font-bold text-white mt-0.5">
                Manipur International University (MIU)
              </h3>
              <p className="text-xs text-[#CAD2E8] mt-0.5 max-w-xl">
                UGC Recognised under Act No. 8 of 2018 & Section 2(f) of UGC Act 1956. Awarding full 3-year B.Voc vocational degrees across 12 technical specialisations.
              </p>
            </div>
          </div>

          <Link
            href="/miu"
            className="btn-sun px-5 py-3 rounded-xl font-bold text-xs sm:text-sm tracking-tight shrink-0 w-full md:w-auto text-center"
          >
            Explore MIU degree programs
          </Link>
        </div>
      </div>
    </section>
  );
}
