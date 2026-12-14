import React from "react";
import Link from "next/link";
import { PlayCircle, ChatsCircle, Code, Briefcase, ArrowRight } from "@phosphor-icons/react/dist/ssr";

const steps = [
  { num: "01", title: "Free demo", icon: PlayCircle },
  { num: "02", title: "Counselling", icon: ChatsCircle },
  { num: "03", title: "Learn by building", icon: Code },
  { num: "04", title: "Placement support", icon: Briefcase },
];

export default function HowItWorksSection() {
  return (
    <section
      aria-label="How it works"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-white text-[#101B35]"
    >
      <div className="max-w-[1200px] mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="heading-2 text-[#101B35]">How it works</h2>
            <p className="body-4 text-[#687386]">
              Four steps from live demo to career readiness.
            </p>
          </div>
          <Link
            href="/book-demo"
            className="btn-primary min-h-[44px] px-5 py-2.5 text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            <span>Book free demo</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rounded-xl border border-[#E5E9F0] bg-[#F5F7FB] p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E5E9F0] text-[#2855C5] flex items-center justify-center">
                    <Icon size={18} weight="bold" />
                  </div>
                  <span className="text-xs font-semibold text-[#687386] tabular-nums">
                    {step.num}
                  </span>
                </div>
                <h3 className="title-4 text-[#101B35]">{step.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
