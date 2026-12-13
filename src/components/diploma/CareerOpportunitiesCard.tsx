"use client";

import React, { useState } from "react";
import { Briefcase, CaretDown } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

interface Props {
  roles: string[];
}

export default function CareerOpportunitiesCard({ roles }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="editorial-card p-6 space-y-3.5 text-left">
      <div className="flex items-center gap-2 text-[#2855C5]">
        <Briefcase size={18} weight="bold" />
        <h3 className="title-4 text-[#101B35]">Career Opportunities ({roles.length})</h3>
      </div>

      <p className="body-4 text-[#596579]">
        Explore professional roles aligned with the skills and practical projects in this diploma.
      </p>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="btn-secondary min-h-[44px] w-full px-4 py-2 text-xs font-semibold inline-flex items-center justify-between gap-2"
      >
        <span>{open ? "Show Less" : "View Career Opportunities"}</span>
        <CaretDown
          size={14}
          weight="bold"
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <ul className="space-y-2 pt-2 border-t border-[#E5E9F0]">
          {roles.map((role) => (
            <li
              key={role}
              className="px-3 py-2.5 rounded-lg bg-[#F5F7FB] border border-[#E5E9F0] flex items-center gap-2.5 text-xs font-semibold text-[#101B35]"
            >
              <Briefcase size={14} weight="fill" className="text-[#2855C5] shrink-0" />
              <span>{role}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
