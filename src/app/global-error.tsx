"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-IN">
      <body className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full rounded-2xl bg-white border border-[#E6EAF1] p-8 text-center space-y-4 shadow-sm">
          <span className="text-xs font-mono text-[#2855C5] block">
            Ref: {error?.digest || "LT-GLOBAL"}
          </span>
          <h1 className="text-2xl font-semibold text-[#101B35]">Unable to display page</h1>
          <p className="text-sm text-[#596579]">
            Please retry or contact support@learnerstrack.com if the issue persists.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#2855C5] text-white font-semibold text-xs cursor-pointer"
          >
            Reload application
          </button>
        </div>
      </body>
    </html>
  );
}
