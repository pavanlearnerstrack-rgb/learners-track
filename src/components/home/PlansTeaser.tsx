import React from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

export default function PlansTeaser() {
  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 bg-[#FAFBFD] border-t border-[#E3E7F1]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
          <span className="caption-3 font-bold uppercase tracking-wider text-[#283B8E] block mb-2">
            Pricing models
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A1540]">
            Smart vs Advance learning
          </h2>
          <p className="text-xs sm:text-base text-[#555F80] mt-2 text-pretty">
            Two comprehensive formats designed to match your study pace and career goals, with flexible EMI support available on both.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto mb-8 sm:mb-10">
          {/* Smart Learning Card */}
          <div className="p-5 sm:p-8 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm flex flex-col justify-between">
            <div>
              <span className="caption-4 uppercase font-bold text-[#555F80] block mb-1">Format 01</span>
              <h3 className="title-2 text-[#0A1540] font-bold mb-2">Smart Learning</h3>
              <div className="mb-6">
                <span className="title-2 font-mono font-bold text-[#0A1540]">₹5,999 to ₹7,999</span>
                <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">EMI available</span>
              </div>

              <ul className="space-y-2.5 text-xs text-[#0A1540] mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>Live mentor led sessions with LMS access for 1 year</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>Capstone project guidance and verified tool stacks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>3 industry verified credentials</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>Mock interviews and ATS friendly resume tuning</span>
                </li>
              </ul>
            </div>

            <Link
              href="/plans"
              className="button-md btn-navy w-full text-center block font-bold"
            >
              Check Smart plan
            </Link>
          </div>

          {/* Advance Learning Card */}
          <div className="p-5 sm:p-8 rounded-2xl bg-white border-2 border-[#283B8E] shadow-xl flex flex-col justify-between relative">
            <span className="absolute -top-3.5 left-6 px-3 py-1 rounded-full bg-[#FFD400] text-[#0A1540] font-bold text-[11px] shadow">
              Placement Recommended
            </span>

            <div>
              <span className="caption-4 uppercase font-bold text-[#283B8E] block mb-1">Format 02</span>
              <h3 className="title-2 text-[#0A1540] font-bold mb-2">Advance Learning</h3>
              <div className="mb-6">
                <span className="title-2 font-mono font-bold text-[#0A1540]">₹7,999 to ₹9,999</span>
                <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">EMI available · 3 Guaranteed Interviews</span>
              </div>

              <ul className="space-y-2.5 text-xs text-[#0A1540] mb-8">
                <li className="flex items-center gap-2 font-semibold">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>Everything in Smart Learning included</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>Live interactive doubt rooms and session archives</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>Study material and comprehensive class notes</span>
                </li>
                <li className="flex items-center gap-2 text-[#0A1540] font-bold">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>100% placement support with 3 guaranteed interviews</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>Lifetime community and master class access</span>
                </li>
              </ul>
            </div>

            <Link
              href="/plans"
              className="button-md btn-sun w-full text-center block font-bold"
            >
              Check Advance plan
            </Link>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/plans"
            className="caption-2 font-bold text-[#283B8E] hover:underline inline-flex items-center gap-1"
          >
            <span>Open full program price selector and comparison matrix</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
