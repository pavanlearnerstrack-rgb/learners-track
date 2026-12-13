"use client";

import React from "react";
import { VideoCamera, CodeBlock, Books, Briefcase } from "@phosphor-icons/react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

const pillars = [
  {
    icon: VideoCamera,
    title: "Live mentor-led cohorts",
    desc: "Interactive classes taught by industry practitioners in scheduled batch slots.",
  },
  {
    icon: CodeBlock,
    title: "Build real projects",
    desc: "Hands-on assignments and capstone builds using production tool stacks.",
  },
  {
    icon: Books,
    title: "1 year LMS access",
    desc: "Revisit recorded sessions, code templates, and structured notes anytime.",
  },
  {
    icon: Briefcase,
    title: "Placement readiness",
    desc: "ATS resume design, mock technical interviews, and hiring partner access.",
  },
];

export default function LearningExperienceSection() {
  return (
    <section
      aria-label="The Learners Track learning experience"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#070D24] border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        <Reveal className="max-w-2xl space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA] block">
            Learning Experience
          </span>
          <h2 className="heading-1 text-white">
            Learn Skills That Matter in the Workplace
          </h2>
          <p className="body-2 text-[#9AA8C4]">
            Build practical knowledge through structured learning, guided training and project-based experience across technology, business and emerging professional fields.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title} className="h-full">
                <div className="luxury-glass rounded-2xl p-6 space-y-4 h-full flex flex-col justify-between">
                  <div className="w-11 h-11 rounded-xl bg-[#2F6BFF]/15 border border-[#2F6BFF]/30 text-[#38CFEA] flex items-center justify-center">
                    <Icon size={22} weight="bold" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="title-3 text-white">{item.title}</h3>
                    <p className="body-4 text-[#9AA8C4]">{item.desc}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
