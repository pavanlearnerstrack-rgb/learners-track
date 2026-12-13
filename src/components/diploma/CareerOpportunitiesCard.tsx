"use client";

import React from "react";
import { Briefcase, ArrowUpRight, CheckCircle } from "@phosphor-icons/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";

interface Props {
  roles: string[];
  programName?: string;
  subtitle?: string;
}

export default function CareerOpportunitiesCard({
  roles,
  programName,
  subtitle = "Explore professional roles aligned with the skills and practical projects in this program.",
}: Props) {
  return (
    <div className="editorial-card p-6 space-y-3.5 text-left">
      <div className="flex items-center gap-2 text-[#2855C5]">
        <Briefcase size={18} weight="bold" />
        <h3 className="title-4 text-[#101B35]">Career Opportunities ({roles.length})</h3>
      </div>

      <p className="body-4 text-[#596579]">{subtitle}</p>

      <Dialog>
        <DialogTrigger className="btn-secondary min-h-[44px] w-full px-4 py-2 text-xs font-semibold inline-flex items-center justify-between gap-2 cursor-pointer">
          <span>View Career Opportunities</span>
          <ArrowUpRight size={14} weight="bold" />
        </DialogTrigger>
        <DialogContent className="bg-white border border-[#E5E9F0] shadow-2xl sm:max-w-lg max-h-[85dvh] flex flex-col p-6">
          <DialogHeader className="text-left space-y-1.5 pr-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#2855C5]">
              <Briefcase size={15} weight="bold" />
              <span>Career Pathways</span>
            </div>
            <DialogTitle className="title-3 text-[#101B35]">
              {programName ? `Career Opportunities — ${programName}` : "Career Opportunities"}
            </DialogTitle>
            <DialogDescription className="body-4 text-[#596579]">
              {roles.length} industry roles aligned with the curriculum and project stack.
            </DialogDescription>
          </DialogHeader>

          <ul className="mt-4 space-y-2.5 overflow-y-auto pr-1 flex-1">
            {roles.map((role) => (
              <li
                key={role}
                className="flex items-center gap-3 rounded-xl border border-[#E5E9F0] bg-[#F5F7FB] px-4 py-3 text-sm font-medium text-[#101B35]"
              >
                <CheckCircle size={17} weight="fill" className="text-[#16A34A] shrink-0" />
                <span>{role}</span>
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </div>
  );
}
