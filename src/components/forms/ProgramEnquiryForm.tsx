"use client";

import React, { useState } from "react";
import Link from "next/link";
import { WhatsappLogo, EnvelopeSimple, Clock } from "@phosphor-icons/react";
import { shortPrograms, diplomaCatalog, bvocCatalog } from "@/lib/programs";
import { getLeadLinks, LeadPayload } from "@/lib/submitLead";
import { cn } from "@/lib/utils";

const qualificationOptions = [
  "10th / SSC",
  "12th / Intermediate",
  "Diploma / Polytechnic",
  "B.Tech / B.E.",
  "B.Sc / BCA",
  "B.Com / BBA / BA",
  "Postgraduate (M.Tech / MBA / MCA / M.Sc)",
  "Working professional",
  "Other",
];

const cityOptions = [
  "Hyderabad",
  "Secunderabad",
  "Warangal",
  "Vijayawada",
  "Visakhapatnam",
  "Bengaluru",
  "Chennai",
  "Pune",
  "Mumbai",
  "Delhi NCR",
  "Kolkata",
  "New Jersey",
  "Imphal",
  "Other City",
];

const startOptions = [
  "Immediately",
  "Within a month",
  "In 1 to 3 months",
  "Just exploring",
];

interface ProgramEnquiryFormProps {
  defaultProgramSlug?: string;
  programFilter?: "all" | "short" | "diploma" | "bvoc";
  source?: LeadPayload["source"];
  heading?: string;
  subheading?: string;
  compact?: boolean;
  variant?: "glass" | "paper";
}

export default function ProgramEnquiryForm({
  defaultProgramSlug = "full-stack-web-development",
  programFilter = "all",
  source = "course-enquiry",
  heading = "Speak With Our Admissions Team",
  subheading = "Get information about the course, eligibility, fees and upcoming batches.",
  compact = false,
  variant = "paper",
}: ProgramEnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState(defaultProgramSlug);
  const [qualification, setQualification] = useState("B.Tech / B.E.");
  const [city, setCity] = useState("Hyderabad");
  const [startTiming, setStartTiming] = useState("Immediately");
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const isGlass = variant === "glass";
  const optionCls = "bg-white text-[#101B35]";

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    const digits = phone.replace(/\D/g, "").replace(/^91/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.phone = "Enter a valid 10 digit Indian mobile number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (!consent) next.consent = "Please accept the privacy notice to continue.";
    return next;
  };

  const buildPayload = (): LeadPayload => ({
    source,
    name,
    phone,
    email,
    program,
    qualification,
    city,
    startTiming,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const { whatsappUrl } = getLeadLinks(buildPayload());
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const { mailtoUrl } = getLeadLinks(buildPayload());

  const inputCls = isGlass
    ? "w-full min-h-[44px] bg-white/[0.06] border border-white/15 rounded-xl px-3.5 text-base sm:text-sm text-white placeholder-[#8D9DB8] focus:outline-none focus:border-[#38CFEA]"
    : "w-full min-h-[44px] bg-[#F5F7FB] border border-[#D8DFEC] rounded-xl px-3.5 text-base sm:text-sm text-[#101B35] placeholder-[#7A869B] focus:outline-none focus:border-[#2855C5]";

  const labelCls = isGlass
    ? "text-xs font-semibold text-[#D6E1F5] block"
    : "text-xs font-semibold text-[#101B35] block";

  const programLabel =
    programFilter === "short"
      ? "Technical Program (22)"
      : programFilter === "diploma"
        ? "Advanced Diploma (13)"
        : programFilter === "bvoc"
          ? "B.Voc Specialisation (12)"
          : "Program of interest (47 total)";

  return (
    <div
      className={cn(
        "rounded-2xl p-6 sm:p-8",
        isGlass
          ? "bg-[#070D24] border border-white/15 text-white"
          : "bg-white border border-[#E5E9F0] text-[#101B35] shadow-xs"
      )}
    >
      <div className={cn("grid grid-cols-1 gap-8 items-start", !compact && "lg:grid-cols-12")}>
        {/* Left: Compact Admissions Info */}
        <div className={cn("space-y-5 text-left", !compact && "lg:col-span-5")}>
          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5] block">
              Admissions &amp; Counselling Desk
            </span>
            <h3 className={cn("heading-3", isGlass ? "text-white" : "text-[#101B35]")}>
              {heading}
            </h3>
            <p className={cn("body-4", isGlass ? "text-[#9AA8C4]" : "text-[#596579]")}>
              {subheading}
            </p>
          </div>

          <div
            className={cn(
              "rounded-xl p-4 space-y-3 text-xs border",
              isGlass ? "bg-white/[0.04] border-white/10 text-[#CBD7F2]" : "bg-[#F5F7FB] border-[#E5E9F0] text-[#596579]"
            )}
          >
            <div className="flex items-start gap-2.5">
              <WhatsappLogo size={16} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
              <div>
                <span className={cn("font-semibold block", isGlass ? "text-white" : "text-[#101B35]")}>
                  WhatsApp Admissions Desk
                </span>
                <span className="tabular-nums">+91 9646362327</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <EnvelopeSimple size={16} weight="bold" className="text-[#2855C5] shrink-0 mt-0.5" />
              <div>
                <span className={cn("font-semibold block", isGlass ? "text-white" : "text-[#101B35]")}>
                  Email Support
                </span>
                <a href="mailto:support@learnerstrack.com" className="hover:underline">
                  support@learnerstrack.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock size={16} weight="bold" className="text-[#2855C5] shrink-0 mt-0.5" />
              <span>Academic team response within one working day.</span>
            </div>
          </div>
        </div>

        {/* Right: Compact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className={cn("space-y-4", !compact && "lg:col-span-7")}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor={`enq-name-${source}`} className={labelCls}>
                Full name *
              </label>
              <input
                id={`enq-name-${source}`}
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className={inputCls}
              />
              {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor={`enq-phone-${source}`} className={labelCls}>
                WhatsApp number *
              </label>
              <input
                id={`enq-phone-${source}`}
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10 digit mobile number"
                className={inputCls}
              />
              {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor={`enq-email-${source}`} className={labelCls}>
                Email address
              </label>
              <input
                id={`enq-email-${source}`}
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputCls}
              />
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor={`enq-program-${source}`} className={labelCls}>
                {programLabel}
              </label>
              <select
                id={`enq-program-${source}`}
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className={inputCls}
              >
                <option value="guidance" className={optionCls}>
                  I need guidance choosing
                </option>
                {(programFilter === "all" || programFilter === "short") && (
                  <optgroup label="Short Programs (22)" className={optionCls}>
                    {shortPrograms.map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name} ({p.smartFee})
                      </option>
                    ))}
                  </optgroup>
                )}
                {(programFilter === "all" || programFilter === "diploma") && (
                  <optgroup label="Advanced Diplomas (13)" className={optionCls}>
                    {diplomaCatalog.map((d) => (
                      <option key={d.id} value={d.slug}>
                        {d.name} ({d.smartFee})
                      </option>
                    ))}
                  </optgroup>
                )}
                {(programFilter === "all" || programFilter === "bvoc") && (
                  <optgroup label="B.Voc Degrees (12)" className={optionCls}>
                    {bvocCatalog.map((b) => (
                      <option key={b.id} value={b.slug}>
                        {b.name} (B.Voc · ₹1,80,000)
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
            </div>
          </div>

          {!compact && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label htmlFor={`enq-qual-${source}`} className={labelCls}>
                  Qualification
                </label>
                <select
                  id={`enq-qual-${source}`}
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  className={inputCls}
                >
                  {qualificationOptions.map((q) => (
                    <option key={q} value={q} className={optionCls}>
                      {q}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={`enq-city-${source}`} className={labelCls}>
                  City
                </label>
                <select
                  id={`enq-city-${source}`}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputCls}
                >
                  {cityOptions.map((c) => (
                    <option key={c} value={c} className={optionCls}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={`enq-start-${source}`} className={labelCls}>
                  Preferred start date
                </label>
                <select
                  id={`enq-start-${source}`}
                  value={startTiming}
                  onChange={(e) => setStartTiming(e.target.value)}
                  className={inputCls}
                >
                  {startOptions.map((s) => (
                    <option key={s} value={s} className={optionCls}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <label className="flex items-start gap-2.5 text-xs cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#2855C5] rounded"
            />
            <span className={isGlass ? "text-[#B8C5DF]" : "text-[#596579]"}>
              I agree to share my enquiry details with Learners Track under our{" "}
              <Link href="/privacy-policy" className="text-[#2855C5] font-semibold underline">
                Privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.consent && <p className="text-xs text-red-500">{errors.consent}</p>}

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              className="btn-primary min-h-[48px] flex-1 px-5 text-sm inline-flex items-center justify-center gap-2"
            >
              <WhatsappLogo size={18} weight="fill" />
              <span>Send Enquiry on WhatsApp</span>
            </button>

            <a
              href={mailtoUrl}
              className={cn(
                "min-h-[48px] px-5 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors",
                isGlass
                  ? "border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.1]"
                  : "border-[#D8DFEC] bg-white text-[#101B35] hover:bg-[#F5F7FB]"
              )}
            >
              <EnvelopeSimple size={17} weight="bold" />
              <span>Email Support</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
