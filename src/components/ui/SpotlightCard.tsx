import React from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export default function SpotlightCard({
  children,
  className = "",
}: SpotlightCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line bg-surface-light hover:border-brand-primary/40 transition-colors duration-150 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}
