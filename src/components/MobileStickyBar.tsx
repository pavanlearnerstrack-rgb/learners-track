import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

interface MobileStickyBarProps {
  title: string;
  priceLabel: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function MobileStickyBar({
  title,
  priceLabel,
  ctaLabel = "Book free demo",
  ctaHref = "/book-demo",
}: MobileStickyBarProps) {
  return (
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-line px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(10,21,64,0.08)]">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-slate truncate">{title}</p>
          <p className="text-sm font-bold font-mono text-brand-navy tabular-nums">
            {priceLabel}
          </p>
        </div>

        <Link
          href={ctaHref}
          className="btn-sun min-h-[44px] px-4 text-xs font-bold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <span>{ctaLabel}</span>
          <ArrowRight size={13} weight="bold" />
        </Link>
      </div>
    </div>
  );
}
