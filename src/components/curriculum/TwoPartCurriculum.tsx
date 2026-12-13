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
        <span className="text-[11px] uppercase font-semibold tracking-[0.12em] text-[#2855C5] block">
          {eyebrow}
        </span>
        <h2 className="heading-3 text-[#101B35]">{heading}</h2>
        {subheading && <p className="body-4 text-[#596579] max-w-2xl">{subheading}</p>}
      </div>

      {/* Desktop Two-Part Editorial Curriculum Card (520px fixed height) */}
      <div className="hidden md:grid md:grid-cols-12 rounded-2xl border border-[#E6EAF1] bg-white shadow-xs overflow-hidden h-[520px]">
        <div
          ref={tabListRef}
          role="tablist"
          aria-orientation="vertical"
          aria-label={heading}
          className="md:col-span-5 border-r border-[#E6EAF1] bg-[#F6F8FC] overflow-y-auto p-3 space-y-1.5"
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
                  "w-full text-left px-3.5 py-3 rounded-xl transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2855C5]",
                  active
                    ? "bg-[#101B35] text-white"
                    : "bg-white hover:bg-[#EEF2FA] text-[#101B35] border border-[#E6EAF1]"
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      className={cn(
                        "text-[10px] font-semibold px-1.5 py-0.5 rounded tabular-nums",
                        active ? "bg-white/20 text-white" : "bg-[#EEF2FA] text-[#2855C5]"
                      )}
                    >
                      {mod.number}
                    </span>
                    <span className={cn("text-[10px] tabular-nums", active ? "text-[#CBD7F2]" : "text-[#596579]")}>
                      {mod.topics.length} topics
                    </span>
                  </div>
                  <p className="text-xs font-semibold leading-snug line-clamp-1">{mod.title}</p>
                </div>
                <ArrowRight
                  size={13}
                  weight="bold"
                  className={cn("shrink-0", active ? "text-white" : "text-[#596579]")}
                />
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${selectedIndex}`}
          aria-labelledby={`tab-${selectedIndex}`}
          className="md:col-span-7 p-6 lg:p-7 flex flex-col justify-between overflow-y-auto bg-white"
        >
          <div className="space-y-5">
            <div className="pb-4 border-b border-[#E6EAF1] flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2855C5] block">
                  {unitLabel} {current.number}
                </span>
                <h3 className="title-2 text-[#101B35] font-semibold mt-0.5">{current.title}</h3>
                {current.subtitle && (
                  <p className="text-xs text-[#596579] mt-1">{current.subtitle}</p>
                )}
              </div>
              <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#F6F8FC] border border-[#E6EAF1] text-[#101B35] tabular-nums">
                {current.topics.length} Topics
              </span>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs uppercase font-semibold text-[#596579] block">
                Topics &amp; practical labs covered
              </span>
              <ul className="space-y-2.5">
                {current.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#101B35]">
                    <CheckCircle size={16} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                    <span className="leading-snug">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {current.tools && current.tools.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase font-semibold text-[#596579]">
                  <Wrench size={13} weight="bold" className="text-[#2855C5]" />
                  <span>Tools used</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {current.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-md bg-[#F6F8FC] border border-[#E6EAF1] text-xs font-medium text-[#101B35]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {current.outcome && (
            <div className="mt-4 p-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
              <span className="text-[10px] uppercase font-semibold text-[#2855C5] block mb-0.5">
                Outcome
              </span>
              <p className="text-xs font-medium text-[#101B35] leading-relaxed">
                You will be able to {current.outcome.replace(/^You will be able to\s*/i, "")}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Compact Accordion (< 768px) */}
      <div className="md:hidden">
        <Accordion className="space-y-2.5">
          {modules.map((mod, idx) => (
            <AccordionItem
              key={`${mod.number}-${mod.title}`}
              value={`mod-${idx}`}
              className="rounded-xl bg-white border border-[#E6EAF1] px-4"
            >
              <AccordionTrigger className="py-3.5 text-left hover:no-underline min-h-[48px]">
                <div className="flex items-center gap-2.5 pr-2">
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#EEF2FA] text-[#2855C5] shrink-0 tabular-nums">
                    {mod.number}
                  </span>
                  <span className="text-sm font-semibold text-[#101B35] leading-snug">
                    {mod.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 pt-2 border-t border-[#E6EAF1] space-y-3">
                <ul className="space-y-1.5">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-xs text-[#101B35]">
                      <CheckCircle size={14} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                {mod.tools && mod.tools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mod.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-md bg-[#F6F8FC] border border-[#E6EAF1] text-[11px] text-[#101B35]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
                {mod.outcome && (
                  <p className="text-xs font-medium text-[#101B35] bg-[#F6F8FC] border border-[#E6EAF1] p-2.5 rounded-lg">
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
