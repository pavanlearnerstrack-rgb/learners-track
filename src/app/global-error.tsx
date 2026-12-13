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
      <body className="min-h-screen bg-[#040816] text-white flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full rounded-3xl bg-[#070D24] border border-white/15 p-8 text-center space-y-4">
          <span className="text-xs font-mono text-[#38CFEA] block">
            Ref: {error?.digest || "LT-GLOBAL"}
          </span>
          <h1 className="text-2xl font-semibold text-white">Unable to display page</h1>
          <p className="text-sm text-[#C7D4F2]">
            Please retry or contact support@learnerstrack.com if the issue persists.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#215AEF] text-white font-semibold text-xs cursor-pointer"
          >
            Reload application
          </button>
        </div>
      </body>
    </html>
  );
}
