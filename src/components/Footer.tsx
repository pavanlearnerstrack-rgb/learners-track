import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="bg-[#101B35] text-[#D8E1F0] pt-14 pb-10 px-4 sm:px-6 border-t border-white/10"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        {/* Top Brand Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/12">
          <div className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white">
            <Image
              src="/brand/logo.png"
              alt="Learners Track official logo"
              width={28}
              height={28}
              className="w-7 h-7 object-contain"
            />
            <span className="font-semibold text-sm text-[#101B35]">Learners Track</span>
            <span className="w-px h-5 bg-[#E5E9F0]" aria-hidden="true" />
            <Image
              src="/brand/miu-seal.png"
              alt="Manipur International University seal"
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
          </div>
          <span className="text-xs text-[#B8C5DF]">
            LT Supercom India Pvt Ltd · UGC Partner of Manipur International University
          </span>
        </div>

        {/* 4 Link Columns (5 links each) + 1 Contact Column */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-xs">
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Programs</h3>
            <ul className="space-y-2 text-[#B8C5DF]">
              <li><Link href="/courses/full-stack-web-development" className="hover:text-white">Full Stack Web Development</Link></li>
              <li><Link href="/courses/data-science" className="hover:text-white">Data Science</Link></li>
              <li><Link href="/courses/generative-ai" className="hover:text-white">Generative AI</Link></li>
              <li><Link href="/courses/cyber-security-and-ethical-hacking" className="hover:text-white">Cyber Security</Link></li>
              <li><Link href="/courses?type=short" className="text-white font-semibold hover:underline">All 22 programs</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Advanced Diplomas</h3>
            <ul className="space-y-2 text-[#B8C5DF]">
              <li><Link href="/advanced-diploma/advanced-diploma-data-analytics" className="hover:text-white">Data Analytics</Link></li>
              <li><Link href="/advanced-diploma/advanced-diploma-web-technologies" className="hover:text-white">Web Technologies</Link></li>
              <li><Link href="/advanced-diploma/advanced-diploma-cloud-computing-devops" className="hover:text-white">Cloud &amp; DevOps</Link></li>
              <li><Link href="/advanced-diploma/master-generative-ai-machine-learning" className="hover:text-white">Generative AI &amp; ML</Link></li>
              <li><Link href="/advanced-diploma" className="text-white font-semibold hover:underline">All 13 diplomas</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">B.Voc Degrees</h3>
            <ul className="space-y-2 text-[#B8C5DF]">
              <li><Link href="/miu/medical-imaging-technology" className="hover:text-white">Medical Imaging</Link></li>
              <li><Link href="/miu/critical-care-technology" className="hover:text-white">Critical Care</Link></li>
              <li><Link href="/miu/it-ites-software-development" className="hover:text-white">Software Development</Link></li>
              <li><Link href="/miu/data-analytics" className="hover:text-white">Data Analytics</Link></li>
              <li><Link href="/bvoc" className="text-white font-semibold hover:underline">All 12 degrees</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Institute</h3>
            <ul className="space-y-2 text-[#B8C5DF]">
              <li><Link href="/about" className="hover:text-white">About Learners Track</Link></li>
              <li><Link href="/plans" className="hover:text-white">Smart vs Advance Plans</Link></li>
              <li><Link href="/jobs" className="hover:text-white">Placement &amp; Jobs</Link></li>
              <li><Link href="/blog" className="hover:text-white">Career Blog</Link></li>
              <li><Link href="/locations" className="text-white font-semibold hover:underline">13 study locations</Link></li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="space-y-2.5 text-[#B8C5DF]">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-[#93B8FF] shrink-0 mt-0.5" />
                <span>Road No. 12, Banjara Hills, Hyderabad 500034</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-[#93B8FF] shrink-0" />
                <a href="tel:+919646362327" className="hover:text-white tabular-nums">+91 9646362327</a>
              </li>
              <li className="flex items-center gap-2">
                <EnvelopeSimple size={14} className="text-[#93B8FF] shrink-0" />
                <a href="mailto:support@learnerstrack.com" className="hover:text-white">support@learnerstrack.com</a>
              </li>
              <li className="text-[#9AA8C4] pt-0.5">
                USA Office: Weehawken, New Jersey
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#9AA8C4]">
          <span>© 2026 Learners Track · LT Supercom India Pvt Ltd.</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/verify" className="hover:text-white">Verify certificate</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms &amp; conditions</Link>
            <Link href="/refund-policy" className="hover:text-white">Refund policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
