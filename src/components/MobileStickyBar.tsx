"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";

interface Props {
  title: string;
  priceLabel: string;
  ctaLabel?: string;
  ctaHref: string;
}

export default function MobileStickyBar({
  title,
  priceLabel,
  ctaLabel = "Book free demo",
  ctaHref,
}: Props) {
  return (
    <div
      role="region"
      aria-label="Program quick action bar"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E6EAF1] shadow-[0_-4px_20px_rgba(16,27,53,0.08)] px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-[#596579] font-medium truncate">{title}</p>
          <p className="text-sm font-semibold text-[#101B35] truncate tabular-nums">
            {priceLabel}
          </p>
        </div>

        <Link
          href={ctaHref}
          className="btn-primary min-h-[44px] px-4 py-2 text-xs shrink-0 inline-flex items-center gap-1.5"
        >
          <span>{ctaLabel}</span>
          <ArrowRight size={13} weight="bold" />
        </Link>
      </div>
    </div>
  );
}
