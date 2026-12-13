import React from "react";
import Link from "next/link";
import {
  Briefcase,
  ChalkboardTeacher,
  SealCheck,
  Code,
  UserFocus,
  Handshake,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";

const reasons = [
  {
    num: "01",
    title: "Direct placement access",
    desc: "Get connected to hiring partners directly and land your first role without the long wait.",
    icon: Briefcase,
    wide: true,
  },
  {
    num: "02",
    title: "Industry mentorship",
    desc: "Learn from practitioners who guide you towards a rewarding career, not just a certificate.",
    icon: ChalkboardTeacher,
    wide: false,
  },
  {
    num: "03",
    title: "Recognised credentials",
    desc: "Earn industry verified certificates that make your profile stand out to employers.",
    icon: SealCheck,
    wide: false,
  },
  {
    num: "04",
    title: "Real world exposure",
    desc: "Work on live projects and real challenges that prepare you for the job from day one.",
    icon: Code,
    wide: false,
  },
  {
    num: "05",
    title: "Career growth support",
    desc: "Resume reviews, mock interviews and one to one guidance at every step.",
    icon: UserFocus,
    wide: false,
  },
  {
    num: "06",
    title: "Network access",
    desc: "Meet industry leaders, hiring managers and peers who open doors for you across corporate teams.",
    icon: Handshake,
    wide: true,
  },
];

export default function WhyChooseSection() {
  return (
    <section
      aria-label="Why learners choose Learners Track"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-b border-line"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-2">
              Why learners choose Learners Track
            </span>
            <h2 className="heading-2 text-brand-navy">
              Practical skills, real mentors, <span className="highlight-word">measurable hiring</span>
            </h2>
            <p className="body-3 text-slate mt-2 prose-justify">
              Six academic commitments embedded into every cohort so students leave with verified work, not slides.
            </p>
          </div>
          <Link
            href="/mentors"
            className="btn-navy min-h-[44px] px-5 py-3 text-xs font-bold inline-flex items-center justify-center gap-2 self-start md:self-auto"
          >
            <span>Meet our industry mentors</span>
            <ArrowRight size={14} weight="bold" className="text-brand-accent" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.num}
                className={`p-6 rounded-2xl border border-line bg-surface-subtle hover:bg-white hover:border-brand-primary/40 transition-colors flex flex-col justify-between gap-4 ${
                  item.wide ? "lg:col-span-2" : "lg:col-span-1"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-brand-navy text-brand-accent flex items-center justify-center">
                    <IconComp size={20} weight="duotone" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate tabular-nums">
                    {item.num}
                  </span>
                </div>

                <div>
                  <h3 className="title-3 font-bold text-brand-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="body-4 text-slate leading-relaxed prose-justify">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
