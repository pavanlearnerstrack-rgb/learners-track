"use client";

import React, { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export interface FaqEntry {
  q: string;
  a: string;
}

interface Props {
  faqs: FaqEntry[];
  initialCount?: number;
  className?: string;
}

export default function CompactFaqAccordion({
  faqs,
  initialCount = 4,
  className,
}: Props) {
  const [showAll, setShowAll] = useState(false);

  if (!faqs || faqs.length === 0) return null;

  const visibleFaqs = showAll ? faqs : faqs.slice(0, initialCount);
  const remaining = faqs.length - initialCount;

  return (
    <div className={cn("space-y-4", className)}>
      <Accordion defaultValue={[0]} className="space-y-2.5">
        {visibleFaqs.map((f, idx) => (
          <AccordionItem
            key={f.q}
            value={idx}
            className="rounded-xl bg-white border border-[#E5E9F0] px-5"
          >
            <AccordionTrigger className="py-4 text-sm font-semibold text-[#101B35] hover:text-[#2855C5] hover:no-underline text-left min-h-[48px]">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="pb-4 pt-2 text-xs sm:text-sm text-[#596579] leading-relaxed border-t border-[#E5E9F0]">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      {remaining > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="btn-secondary min-h-[42px] px-4 py-2 text-xs font-semibold inline-flex items-center gap-2"
          >
            <span>{showAll ? "Show Fewer FAQs" : `Show All FAQs (${faqs.length})`}</span>
            <CaretDown
              size={14}
              weight="bold"
              className={cn("transition-transform duration-200", showAll && "rotate-180")}
            />
          </button>
        </div>
      )}
    </div>
  );
}
