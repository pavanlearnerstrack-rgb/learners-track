"use client";

import React from "react";

export interface SplitTextProps {
  text: string;
  className?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  [key: string]: unknown;
}

export default function SplitText({
  text,
  className = "",
  tag = "p",
}: SplitTextProps) {
  const Tag = tag;
  return <Tag className={className}>{text}</Tag>;
}
