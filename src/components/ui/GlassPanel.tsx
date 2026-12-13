import React from "react";
import { cn } from "@/lib/utils";

interface SurfaceProps {
  children: React.ReactNode;
  className?: string;
}

export function GlassPanel({ children, className }: SurfaceProps) {
  return <div className={cn("glass-panel p-6 sm:p-8", className)}>{children}</div>;
}

export function GlassCard({
  children,
  className,
  glowBorder = false,
}: SurfaceProps & { glowBorder?: boolean }) {
  if (glowBorder) {
    return (
      <div className={cn("gradient-border-card", className)}>
        <div className="p-6 sm:p-8 glass-card border-0 shadow-none">{children}</div>
      </div>
    );
  }
  return <div className={cn("glass-card p-6", className)}>{children}</div>;
}

export function PaperPanel({ children, className }: SurfaceProps) {
  return (
    <div
      className={cn(
        "surface-paper rounded-3xl border border-[#DCE3F1] p-6 sm:p-10 shadow-xl",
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
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA]",
        className
      )}
    >
      {children}
    </span>
  );
}
