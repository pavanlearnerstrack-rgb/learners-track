import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, ArrowRight } from "@phosphor-icons/react/dist/ssr";

const collegeMous = [
  {
    name: "Visvesvaraya College of Engineering & Technology (VCET)",
    fullTitle: "Vardhaman / Visvesvaraya College of Engineering and Technology",
    city: "Hyderabad, Telangana",
    scope: "Campus skill workshops in full stack development, generative AI labs, and student placement drives.",
    photo: "/uploads/2026-11/vcet-mou-mou18.webp",
    logo: "/uploads/2026-11/vcet-logo-mou18.webp",
    badges: ["Full Stack Lab", "Generative AI", "Campus Placement Drives"],
  },
  {
    name: "Narayana Engineering College",
    fullTitle: "Narayana Engineering College",
    city: "Nellore, Andhra Pradesh",
    scope: "Technical skill acceleration, cloud and data science workshops, and industrial project mentoring.",
    photo: "/uploads/2026-11/narayana-mou-mou18.webp",
    logo: null,
    badges: ["Skill Acceleration", "Project Labs", "Technical Internships"],
  },
  {
    name: "AIMS Degree College for Women",
    fullTitle: "AIMS Degree College for Women",
    city: "Hyderabad, Telangana",
    scope: "Dedicated Women in Tech career readiness, corporate interview preparation, and software engineering cohorts.",
    photo: "/uploads/2026-11/aims-mou-mou18.webp",
    logo: "/uploads/2026-11/aims-logo-mou18.webp",
    badges: ["Women in Tech", "Corporate Hiring", "Placement Mentorship"],
  },
  {
    name: "Anaya Degree College",
    fullTitle: "Anaya Degree College",
    city: "Hyderabad Region",
    scope: "Vocational degree integration (B.Voc), National Skills Qualifications Framework pathways, and dual credentials.",
    photo: "/uploads/2026-11/anaya-mou-mou18.webp",
    logo: "/uploads/2026-11/anaya-logo-mou18.webp",
    badges: ["B.Voc Integration", "NSQF Pathways", "Dual Certification"],
  },
];

export default function MOUCollegesTeaser() {
  return (
    <section
      aria-label="Institutional Academic MOUs and College Alliances"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-surface-subtle border-b border-[#E3E7F1]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A1540]/5 border border-[#0A1540]/10 mb-3 text-[#0A1540] text-xs font-bold">
              <GraduationCap size={16} weight="bold" className="text-[#283B8E]" />
              <span>College MOUs &amp; Campus Collaborations</span>
            </div>
            <h2 className="heading-2 text-[#0A1540] leading-tight">
              Colleges we have <span className="highlight-word">signed MOUs with</span>
            </h2>
            <p className="body-3 text-[#4A5568] mt-2 leading-relaxed prose-justify">
              Four academic institutions so far. Inspect our signed campus partnerships in Hyderabad and Nellore with photography from each signing ceremony.
            </p>
          </div>

          <Link
            href="/collaborations"
            className="btn-navy shrink-0 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl w-full sm:w-auto min-h-[44px]"
          >
            <span>See all collaborations</span>
            <ArrowRight size={15} weight="bold" className="text-[#FFDD00]" />
          </Link>
        </div>

        {/* 4 College Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {collegeMous.map((col) => (
            <div
              key={col.name}
              className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm hover:border-[#283B8E]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-5 bg-[#0A1540] border border-[#E3E7F1]">
                  <Image
                    src={col.photo}
                    alt={`${col.name} official MOU signing ceremony`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0A1540]/95 text-[10px] font-bold text-[#FFDD00] border border-white/15">
                    Official MOU Signed
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0A1540] leading-snug">
                      {col.name}
                    </h3>
                    <p className="text-xs text-slate">
                      {col.city}
                    </p>
                  </div>

                  {col.logo ? (
                    <div className="w-12 h-12 rounded-xl bg-white border border-[#E3E7F1] p-1 flex items-center justify-center shrink-0">
                      <Image
                        src={col.logo}
                        alt={`${col.name} logo`}
                        width={44}
                        height={44}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-[#283B8E]/10 border border-[#283B8E]/20 flex items-center justify-center shrink-0 text-[#283B8E]">
                      <GraduationCap size={22} weight="bold" />
                    </div>
                  )}
                </div>

                <p className="text-xs text-[#4A5568] leading-relaxed prose-justify">
                  {col.scope}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-[#E3E7F1] flex flex-wrap items-center gap-1.5">
                {col.badges.map((b) => (
                  <span
                    key={b}
                    className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-surface-subtle border border-[#E3E7F1] text-[#283B8E]"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
