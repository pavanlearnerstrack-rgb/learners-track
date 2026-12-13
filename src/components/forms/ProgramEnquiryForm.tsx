"use client";

import React, { useState } from "react";
import Link from "next/link";
import { WhatsappLogo, EnvelopeSimple, Phone } from "@phosphor-icons/react";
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
  source?: LeadPayload["source"];
  heading?: string;
  subheading?: string;
  compact?: boolean;
  variant?: "glass" | "paper";
}

export default function ProgramEnquiryForm({
  defaultProgramSlug = "full-stack-web-development",
  source = "course-enquiry",
  heading = "Get the full syllabus and counselling call",
  subheading = "Share your details and connect directly with our academic team on WhatsApp or email. We reply within one working day.",
  compact = false,
  variant = "glass",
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

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Please enter your full name.";
    const digits = phone.replace(/\D/g, "").replace(/^91/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      next.phone = "Enter a valid 10 digit Indian mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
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
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }
    setErrors({});
    const links = getLeadLinks(buildPayload());
    window.open(links.whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const mailtoHref = getLeadLinks(buildPayload()).mailtoUrl;

  const inputCls = cn(
    "w-full h-12 rounded-xl border px-3.5 text-base sm:text-sm font-medium focus:outline-none transition-colors",
    isGlass
      ? "bg-[#070D24]/90 border-white/[0.15] text-white placeholder:text-[#94A3C4] focus:border-[#38CFEA]"
      : "bg-white border-[#DCE3F1] text-[#070D24] placeholder:text-[#64748B] focus:border-[#215AEF]"
  );

  const labelCls = cn(
    "text-xs font-semibold block",
    isGlass ? "text-[#D4DFF7]" : "text-[#070D24]"
  );

  const optionCls = isGlass ? "bg-[#070D24] text-white" : "bg-white text-[#070D24]";

  return (
    <div
      className={cn(
        isGlass
          ? "glass-panel p-6 sm:p-8"
          : "surface-paper rounded-3xl border border-[#DCE3F1] p-6 sm:p-8 shadow-sm"
      )}
    >
      <div className="mb-6">
        <span
          className={cn(
            "text-[11px] uppercase tracking-[0.14em] font-semibold block mb-1.5",
            isGlass ? "text-[#38CFEA]" : "text-[#215AEF]"
          )}
        >
          Admissions &amp; Counselling Desk
        </span>
        <h3 className={cn("title-1 font-semibold", isGlass ? "text-white" : "text-[#070D24]")}>
          {heading}
        </h3>
        <p className={cn("body-4 mt-1.5", isGlass ? "text-[#B6C3E0]" : "text-[#334155]")}>
          {subheading}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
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
            {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor={`enq-phone-${source}`} className={labelCls}>
              Mobile number (WhatsApp) *
            </label>
            <input
              id={`enq-phone-${source}`}
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10 digit mobile number"
              className={cn(inputCls, "font-mono")}
            />
            {errors.phone && <p className="text-xs text-red-400">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor={`enq-email-${source}`} className={labelCls}>
              Email address *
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
            {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor={`enq-program-${source}`} className={labelCls}>
              Program of interest (47 total) *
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
              <optgroup label="Short Programs (22)" className={optionCls}>
                {shortPrograms.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.name} ({p.smartFee})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Advanced Diplomas & Certifications (13)" className={optionCls}>
                {diplomaCatalog.map((d) => (
                  <option key={d.id} value={d.slug}>
                    {d.name} ({d.smartFee})
                  </option>
                ))}
              </optgroup>
              <optgroup label="B.Voc Degrees with MIU (12)" className={optionCls}>
                {bvocCatalog.map((b) => (
                  <option key={b.id} value={b.slug}>
                    {b.name} (B.Voc · ₹1,80,000)
                  </option>
                ))}
              </optgroup>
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
                When to start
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

        <label
          className={cn(
            "flex items-start gap-2.5 text-xs pt-1 cursor-pointer",
            isGlass ? "text-[#B6C3E0]" : "text-[#334155]"
          )}
        >
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#2F6BFF] rounded"
          />
          <span>
            I agree to share my enquiry details with Learners Track under our{" "}
            <Link
              href="/privacy-policy"
              className={cn(
                "font-semibold underline",
                isGlass ? "text-[#38CFEA]" : "text-[#215AEF]"
              )}
            >
              Privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && <p className="text-xs text-red-400">{errors.consent}</p>}

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="btn-electric flex-1 min-h-[48px] px-5 text-sm inline-flex items-center justify-center gap-2"
          >
            <WhatsappLogo size={18} weight="fill" />
            <span>Send on WhatsApp</span>
          </button>

          <a
            href={mailtoHref}
            className={cn(
              "min-h-[48px] px-5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors",
              isGlass
                ? "btn-glass"
                : "border border-[#DCE3F1] bg-white hover:bg-[#E8EEF8] text-[#070D24]"
            )}
          >
            <EnvelopeSimple size={16} weight="bold" />
            <span>Email support</span>
          </a>
        </div>

        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 text-[11px] pt-3 border-t",
            isGlass
              ? "text-[#94A3C4] border-white/[0.1]"
              : "text-[#475569] border-[#DCE3F1]"
          )}
        >
          <span>Direct academic response within one working day.</span>
          <a
            href="tel:+919646362327"
            className={cn(
              "inline-flex items-center gap-1 font-semibold hover:underline font-mono tabular-nums",
              isGlass ? "text-white" : "text-[#070D24]"
            )}
          >
            <Phone size={12} weight="bold" />
            <span>+91 9646362327</span>
          </a>
        </div>
      </form>
    </div>
  );
}
