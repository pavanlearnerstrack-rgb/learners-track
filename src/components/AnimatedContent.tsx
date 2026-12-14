"use client";

import React from "react";

interface AnimatedContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  distance?: number;
  direction?: "vertical" | "horizontal";
  reverse?: boolean;
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  threshold?: number;
  delay?: number;
}

export default function AnimatedContent({
  children,
  className = "",
  ...rest
}: AnimatedContentProps) {
  return (
    <div className={className} {...rest}>
      {children}
    </div>
  );
}
