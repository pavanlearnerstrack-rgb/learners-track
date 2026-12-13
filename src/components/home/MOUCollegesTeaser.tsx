import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";

const collegeMous = [
  {
    name: "Visvesvaraya College of Engineering & Technology (VCET)",
    city: "Hyderabad, Telangana",
    scope: "Campus skill workshops in full stack development, generative AI labs, and student placement drives.",
    photo: "/uploads/2026-11/vcet-mou-mou18.webp",
    logo: "/uploads/2026-11/vcet-logo-mou18.webp",
    badges: ["Full Stack Lab", "Generative AI", "Campus Placement Drives"],
  },
  {
    name: "Narayana Engineering College",
    city: "Nellore, Andhra Pradesh",
    scope: "Technical skill acceleration, cloud and data science workshops, and industrial project mentoring.",
    photo: "/uploads/2026-11/narayana-mou-mou18.webp",
    logo: null,
    badges: ["Skill Acceleration", "Project Labs", "Technical Internships"],
  },
  {
    name: "AIMS Degree College for Women",
    city: "Hyderabad, Telangana",
    scope: "Dedicated Women in Tech career readiness, corporate interview preparation, and software engineering cohorts.",
    photo: "/uploads/2026-11/aims-mou-mou18.webp",
    logo: "/uploads/2026-11/aims-logo-mou18.webp",
    badges: ["Women in Tech", "Corporate Hiring", "Placement Mentorship"],
  },
  {
    name: "Anaya Degree College",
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
      aria-label="College MOUs and Academic Alliances"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] border-b border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="max-w-2xl space-y-3">
            <EyebrowTag>
              <GraduationCap size={14} weight="bold" />
              <span>College MOUs &amp; Alliances</span>
            </EyebrowTag>
            <h2 className="heading-2 text-white">
              Signed MOUs with{" "}
              <span className="hero-text-gradient">four engineering &amp; degree colleges</span>
            </h2>
            <p className="body-3 text-[#B6C3E0] prose-justify">
              Inspect our academic collaborations across Hyderabad and Nellore with photography from each formal MOU signing ceremony.
            </p>
          </Reveal>

          <Link
            href="/collaborations"
            className="btn-glass min-h-[44px] px-5 text-xs inline-flex items-center gap-2 self-start md:self-auto"
          >
            <span>See all collaborations</span>
            <ArrowRight size={14} weight="bold" className="text-[#38CFEA]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {collegeMous.map((col) => (
            <div key={col.name} className="glass-card p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div>
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden mb-5 bg-[#070D24] border border-white/[0.1]">
                  <Image
                    src={col.photo}
                    alt={`${col.name} MOU signing ceremony`}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#040816]/90 border border-white/[0.14] text-[10px] font-semibold text-[#38CFEA]">
                    Official MOU Signed
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="title-3 text-white leading-snug">{col.name}</h3>
                    <p className="text-xs text-[#94A3C4] mt-0.5">{col.city}</p>
                  </div>
                  {col.logo ? (
                    <div className="w-11 h-11 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                      <Image
                        src={col.logo}
                        alt={`${col.name} logo`}
                        width={40}
                        height={40}
                        className="object-contain w-full h-full"
                      />
                    </div>
                  ) : (
                    <div className="w-11 h-11 rounded-xl bg-white/[0.08] border border-white/[0.14] flex items-center justify-center shrink-0 text-[#38CFEA]">
                      <GraduationCap size={20} weight="bold" />
                    </div>
                  )}
                </div>

                <p className="text-xs text-[#B6C3E0] leading-relaxed prose-justify">
                  {col.scope}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                {col.badges.map((b) => (
                  <span
                    key={b}
                    className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-[#D4DFF7]"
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
