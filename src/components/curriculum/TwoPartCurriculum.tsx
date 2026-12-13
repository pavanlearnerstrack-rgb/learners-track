"use client";

import React, { useState, useRef } from "react";
import { CheckCircle, ArrowRight, Wrench } from "@phosphor-icons/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export interface CurriculumModuleItem {
  number: string;
  title: string;
  subtitle?: string;
  topics: string[];
  tools?: string[];
  outcome?: string;
}

interface TwoPartCurriculumProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  modules: CurriculumModuleItem[];
  unitLabel?: string;
}

export default function TwoPartCurriculum({
  eyebrow = "Structured Curriculum",
  heading,
  subheading,
  modules,
  unitLabel = "Module",
}: TwoPartCurriculumProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabListRef = useRef<HTMLDivElement>(null);

  if (!modules || modules.length === 0) return null;
  const current = modules[selectedIndex] || modules[0];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % modules.length;
      setSelectedIndex(next);
      const btns = tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      btns?.[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + modules.length) % modules.length;
      setSelectedIndex(prev);
      const btns = tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      btns?.[prev]?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedIndex(idx);
    }
  };

  return (
    <section aria-label={heading} className="space-y-6">
      <div className="space-y-1.5">
        <span className="text-[11px] uppercase font-semibold tracking-[0.14em] text-[#38CFEA] block">
          {eyebrow}
        </span>
        <h2 className="heading-3 text-white">{heading}</h2>
        {subheading && <p className="body-4 text-[#B6C3E0] max-w-2xl">{subheading}</p>}
      </div>

      {/* Desktop Two-Part Glass Curriculum Card (~520px fixed height) */}
      <div className="hidden md:grid md:grid-cols-12 glass-panel p-0 overflow-hidden h-[520px]">
        {/* Left List (40% width) */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-orientation="vertical"
          aria-label={heading}
          className="md:col-span-5 border-r border-white/[0.1] bg-[#040816]/55 overflow-y-auto p-3 space-y-1.5"
        >
          {modules.map((mod, idx) => {
            const active = selectedIndex === idx;
            return (
              <button
                key={`${mod.number}-${mod.title}`}
                type="button"
                role="tab"
                id={`tab-${idx}`}
                aria-selected={active}
                aria-controls={`panel-${idx}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={cn(
                  "w-full text-left px-3.5 py-3 rounded-xl transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38CFEA]",
                  active
                    ? "bg-[#215AEF] text-white shadow-md"
                    : "bg-white/[0.04] hover:bg-white/[0.08] text-[#D4DFF7] border border-white/[0.08]"
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      className={cn(
                        "text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded",
                        active ? "bg-white/20 text-white" : "bg-white/[0.08] text-[#38CFEA]"
                      )}
                    >
                      {mod.number}
                    </span>
                    <span className={cn("text-[10px]", active ? "text-[#D4DFF7]" : "text-[#94A3C4]")}>
                      {mod.topics.length} topics
                    </span>
                  </div>
                  <p className="text-xs font-semibold leading-snug line-clamp-1">{mod.title}</p>
                </div>
                <ArrowRight
                  size={13}
                  weight="bold"
                  className={cn("shrink-0", active ? "text-white" : "text-[#94A3C4]")}
                />
              </button>
            );
          })}
        </div>

        {/* Right Fixed-Height Detail Panel (60% width) */}
        <div
          role="tabpanel"
          id={`panel-${selectedIndex}`}
          aria-labelledby={`tab-${selectedIndex}`}
          className="md:col-span-7 p-6 lg:p-7 flex flex-col justify-between overflow-y-auto bg-[#070D24]/75"
        >
          <div className="space-y-5">
            <div className="pb-4 border-b border-white/[0.1] flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#38CFEA] block">
                  {unitLabel} {current.number}
                </span>
                <h3 className="title-2 text-white font-semibold mt-0.5">{current.title}</h3>
                {current.subtitle && (
                  <p className="text-xs text-[#94A3C4] mt-1">{current.subtitle}</p>
                )}
              </div>
              <span className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[#D4DFF7]">
                {current.topics.length} Topics
              </span>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs uppercase font-semibold text-[#94A3C4] block">
                Topics &amp; practical labs covered
              </span>
              <ul className="space-y-2.5">
                {current.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E2E8F5]">
                    <CheckCircle size={16} weight="fill" className="text-[#10B981] shrink-0 mt-0.5" />
                    <span className="leading-snug">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {current.tools && current.tools.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase font-semibold text-[#94A3C4]">
                  <Wrench size={13} weight="bold" className="text-[#38CFEA]" />
                  <span>Tools used</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {current.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-[#D4DFF7]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {current.outcome && (
            <div className="mt-4 p-4 rounded-xl bg-white/[0.05] border border-white/[0.12]">
              <span className="text-[10px] uppercase font-semibold text-[#38CFEA] block mb-0.5">
                Outcome
              </span>
              <p className="text-xs font-medium text-white leading-relaxed">
                You will be able to {current.outcome.replace(/^You will be able to\s*/i, "")}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Compact Glass Accordion (< 768px) */}
      <div className="md:hidden">
        <Accordion className="space-y-2.5">
          {modules.map((mod, idx) => (
            <AccordionItem
              key={`${mod.number}-${mod.title}`}
              value={`mod-${idx}`}
              className="rounded-2xl bg-white/[0.05] border border-white/[0.12] px-4"
            >
              <AccordionTrigger className="py-3.5 text-left hover:no-underline min-h-[48px]">
                <div className="flex items-center gap-2.5 pr-2">
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-white/[0.08] text-[#38CFEA] shrink-0">
                    {mod.number}
                  </span>
                  <span className="text-sm font-semibold text-white leading-snug">
                    {mod.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 pt-1 border-t border-white/[0.1] space-y-3">
                <ul className="space-y-1.5">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-xs text-[#E2E8F5]">
                      <CheckCircle size={14} weight="fill" className="text-[#10B981] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                {mod.tools && mod.tools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mod.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.1] text-[11px] font-mono text-[#D4DFF7]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
                {mod.outcome && (
                  <p className="text-xs font-medium text-[#38CFEA] bg-white/[0.04] border border-white/[0.08] p-2.5 rounded-lg">
                    Outcome: {mod.outcome}
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
