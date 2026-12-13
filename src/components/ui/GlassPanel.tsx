import React from "react";
import { cn } from "@/lib/utils";

interface SurfaceProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassPanel({ children, className }: SurfaceProps) {
  return <div className={cn("editorial-card rounded-2xl p-6 sm:p-8", className)}>{children}</div>;
}

export function GlassCard({
  children,
  className,
}: SurfaceProps & { glowBorder?: boolean }) {
  return <div className={cn("editorial-card p-6", className)}>{children}</div>;
}

export function PaperPanel({ children, className }: SurfaceProps) {
  return (
    <div
      className={cn(
        "surface-paper p-6 sm:p-10 shadow-xs",
        className
      )}
    >
      {children}
    </div>
  );
}

export function EyebrowTag({
  children,
  className,
  dark = false,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[0.12em]",
        dark
          ? "bg-white/10 border border-white/20 text-white"
          : "bg-[#EEF2FA] border border-[#DCE4F5] text-[#2855C5]",
        className
      )}
    >
      {children}
    </span>
  );
}
