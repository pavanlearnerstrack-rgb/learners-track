import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCapIcon, ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

const collegeMous = [
  {
    name: "VCET Hyderabad",
    fullTitle: "Vardhaman College of Engineering and Technology",
    city: "Hyderabad, Telangana",
    scope: "Centers of excellence in full stack development, generative AI labs, and on-campus student placement drives.",
    photo: "/uploads/2026-11/vcet-mou-mou18.webp",
    logo: "/uploads/2026-11/vcet-logo-mou18.webp",
    badges: ["Full Stack Lab", "Generative AI", "Campus Placement Drives"],
  },
  {
    name: "Narayana Engineering College",
    fullTitle: "Narayana Engineering College",
    city: "Nellore, Andhra Pradesh",
    scope: "Technical skill acceleration, cloud & data science internships, and industrial project mentoring.",
    photo: "/uploads/2026-11/narayana-mou-mou18.webp",
    logo: null,
    badges: ["Skill Acceleration", "Project Labs", "Technical Internships"],
  },
  {
    name: "AIMS Degree College for Women",
    fullTitle: "AIMS Degree College for Women",
    city: "Hyderabad, Telangana",
    scope: "Dedicated Women-in-Tech career acceleration, corporate placement readiness, and software engineering cohorts.",
    photo: "/uploads/2026-11/aims-mou-mou18.webp",
    logo: "/uploads/2026-11/aims-logo-mou18.webp",
    badges: ["Women in Tech", "Corporate Hiring", "Placement Mentorship"],
  },
  {
    name: "Anaya Degree College",
    fullTitle: "Anaya Degree College",
    city: "Regional Campus",
    scope: "Vocational degree integration (B.Voc), National Skills Qualifications Framework (NSQF) pathways, and dual credentials.",
    photo: "/uploads/2026-11/anaya-mou-mou18.webp",
    logo: "/uploads/2026-11/anaya-logo-mou18.webp",
    badges: ["B.Voc Integration", "NSQF Pathways", "Dual Certification"],
  },
];

export default function MOUCollegesTeaser() {
  return (
    <section
      aria-label="Institutional Academic MOUs and College Alliances"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-b border-[#E3E7F1]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0A1540]/5 border border-[#0A1540]/10 mb-3 text-[#0A1540] text-xs font-bold">
              <GraduationCapIcon className="w-4 h-4 text-[#283B8E]" />
              <span>Institutional Alliances & Campus Centers of Excellence</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A1540] leading-tight">
              Official MOUs with premier engineering colleges
            </h2>
            <p className="text-xs sm:text-base text-[#4A5568] mt-2 leading-relaxed">
              Learners Track signs formal Memorandums of Understanding (MOUs) with autonomous engineering colleges and degree institutes to establish on-campus technical skill labs, faculty development, and placement drives.
            </p>
          </div>

          <Link
            href="/collaborations"
            className="btn-navy shrink-0 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl w-full sm:w-auto text-center self-start md:self-auto"
          >
            <span>Explore all institutional MOUs</span>
            <ArrowRightIcon className="w-4 h-4 text-[#FFDD00]" />
          </Link>
        </div>

        {/* 4 College Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {collegeMous.map((col) => (
            <div
              key={col.name}
              className="p-5 sm:p-6 rounded-3xl bg-[#FAFBFD] border border-[#E3E7F1] shadow-sm hover:shadow-md hover:border-[#283B8E]/40 hover:bg-white transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Real Signing Ceremony Photo Container */}
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-5 bg-[#0A1540] border border-[#E3E7F1] shadow-inner">
                  <Image
                    src={col.photo}
                    alt={`${col.name} official MOU signing ceremony`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1540]/60 via-transparent to-transparent" />

                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0A1540]/90 backdrop-blur-md text-[10px] font-bold text-[#FFDD00] border border-white/10 shadow">
                    Official MOU Signed
                  </span>
                </div>

                {/* College Title and Logo Lockup */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0A1540] group-hover:text-[#283B8E] transition-colors leading-snug">
                      {col.name}
                    </h3>
                    <p className="text-xs text-[#718096]">
                      {col.fullTitle} · {col.city}
                    </p>
                  </div>

                  {col.logo ? (
                    <div className="w-12 h-12 rounded-xl bg-white border border-[#E3E7F1] p-1 flex items-center justify-center shrink-0 shadow-xs">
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
                      <GraduationCapIcon className="w-6 h-6" />
                    </div>
                  )}
                </div>

                <p className="text-xs text-[#4A5568] leading-relaxed">
                  {col.scope}
                </p>
              </div>

              {/* Badges / Highlights */}
              <div className="pt-4 mt-5 border-t border-[#E3E7F1] flex flex-wrap items-center gap-1.5">
                {col.badges.map((b) => (
                  <span
                    key={b}
                    className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#E3E7F1] text-[#283B8E]"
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
