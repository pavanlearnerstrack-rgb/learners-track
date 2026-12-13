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
    <div className="editorial-card p-6 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="title-4 text-[#101B35] flex items-center gap-2">
          <Briefcase size={17} weight="bold" className="text-[#2855C5]" />
          <span>Career Opportunities ({roles.length})</span>
        </h3>
      </div>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="btn-secondary min-h-[44px] w-full px-4 py-2 text-xs font-semibold inline-flex items-center justify-between gap-2"
      >
        <span>{open ? "Hide Career Opportunities" : "View Career Opportunities"}</span>
        <CaretDown
          size={14}
          weight="bold"
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open && (
        <ul className="space-y-2 pt-2 border-t border-[#E6EAF1]">
          {roles.map((role) => (
            <li
              key={role}
              className="px-3 py-2.5 rounded-lg bg-[#F6F8FC] border border-[#E6EAF1] flex items-center gap-2.5 text-xs font-semibold text-[#101B35]"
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
