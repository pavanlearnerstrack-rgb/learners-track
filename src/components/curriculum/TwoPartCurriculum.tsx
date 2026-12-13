"use client";

import React, { useState, useRef } from "react";
import { CheckCircle, ArrowRight, Wrench } from "@phosphor-icons/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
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
        <span className="text-xs uppercase font-bold tracking-wider text-brand-primary block">
          {eyebrow}
        </span>
        <h2 className="heading-3 text-brand-navy">{heading}</h2>
        {subheading && <p className="body-4 text-slate max-w-2xl">{subheading}</p>}
      </div>

      {/* Desktop Two-Part Card (~520px fixed height) */}
      <div className="hidden md:grid md:grid-cols-12 rounded-2xl bg-white border border-line shadow-sm overflow-hidden h-[520px]">
        {/* Left List (40% width) */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-orientation="vertical"
          aria-label={heading}
          className="md:col-span-5 border-r border-line bg-surface-subtle overflow-y-auto p-3 space-y-1.5"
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
                  "w-full text-left px-3.5 py-3 rounded-xl transition-colors flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                  active
                    ? "bg-brand-navy text-white shadow-sm"
                    : "bg-white hover:bg-brand-tint text-brand-navy border border-line/70"
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      className={cn(
                        "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded",
                        active ? "bg-brand-accent text-brand-navy" : "bg-brand-tint text-brand-primary"
                      )}
                    >
                      {mod.number}
                    </span>
                    <span className={cn("text-[10px]", active ? "text-[#CAD2E8]" : "text-slate")}>
                      {mod.topics.length} topics
                    </span>
                  </div>
                  <p className="text-xs font-bold leading-snug line-clamp-1">{mod.title}</p>
                </div>
                <ArrowRight
                  size={13}
                  weight="bold"
                  className={cn("shrink-0", active ? "text-brand-accent" : "text-slate")}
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
          className="md:col-span-7 p-6 lg:p-7 flex flex-col justify-between overflow-y-auto bg-white"
        >
          <div className="space-y-5">
            <div className="pb-4 border-b border-line flex items-start justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary block">
                  {unitLabel} {current.number}
                </span>
                <h3 className="title-2 text-brand-navy font-bold mt-0.5">{current.title}</h3>
                {current.subtitle && (
                  <p className="text-xs text-slate mt-1">{current.subtitle}</p>
                )}
              </div>
              <Badge variant="secondary" className="shrink-0 text-[11px] font-mono">
                {current.topics.length} Topics
              </Badge>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs uppercase font-bold text-slate block">
                Topics & practical labs covered
              </span>
              <ul className="space-y-2.5">
                {current.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-navy">
                    <CheckCircle size={16} weight="fill" className="text-ok shrink-0 mt-0.5" />
                    <span className="leading-snug">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            {current.tools && current.tools.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase font-bold text-slate">
                  <Wrench size={13} weight="bold" className="text-brand-primary" />
                  <span>Tools used</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {current.tools.map((tool) => (
                    <Badge key={tool} variant="outline" className="bg-surface-subtle text-brand-navy text-xs">
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>

          {current.outcome && (
            <div className="mt-4 p-4 rounded-xl bg-brand-tint border border-line">
              <span className="text-[10px] uppercase font-bold text-brand-primary block mb-0.5">
                Outcome
              </span>
              <p className="text-xs font-semibold text-brand-navy leading-relaxed">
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
              className="rounded-xl bg-white border border-line px-4"
            >
              <AccordionTrigger className="py-3.5 text-left hover:no-underline min-h-[48px]">
                <div className="flex items-center gap-2.5 pr-2">
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-brand-tint text-brand-primary shrink-0">
                    {mod.number}
                  </span>
                  <span className="text-sm font-bold text-brand-navy leading-snug">
                    {mod.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 pt-1 border-t border-line space-y-3">
                <ul className="space-y-1.5">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-xs text-brand-navy">
                      <CheckCircle size={14} weight="fill" className="text-ok shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
                {mod.tools && mod.tools.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {mod.tools.map((tool) => (
                      <Badge key={tool} variant="secondary" className="text-[11px]">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                )}
                {mod.outcome && (
                  <p className="text-xs font-semibold text-brand-primary bg-brand-tint p-2.5 rounded-lg">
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
