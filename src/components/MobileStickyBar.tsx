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
    <div className="md:hidden fixed inset-x-0 bottom-0 z-40 glass-nav border-t border-white/[0.14] px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-[#B6C3E0] truncate">{title}</p>
          <p className="text-sm font-semibold font-mono text-white tabular-nums truncate">
            {priceLabel}
          </p>
        </div>

        <Link
          href={ctaHref}
          className="btn-electric min-h-[44px] px-4 text-xs inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
        >
          <span>{ctaLabel}</span>
          <ArrowRight size={13} weight="bold" />
        </Link>
      </div>
    </div>
  );
}
