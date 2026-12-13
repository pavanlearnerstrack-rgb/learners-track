"use client";

import React, { useState } from "react";
import Link from "next/link";
import { WhatsappLogo, EnvelopeSimple, Phone } from "@phosphor-icons/react";
import { shortPrograms, diplomaCatalog, bvocCatalog } from "@/lib/programs";
import { getLeadLinks, LeadPayload } from "@/lib/submitLead";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
}

export default function ProgramEnquiryForm({
  defaultProgramSlug = "full-stack-web-development",
  source = "course-enquiry",
  heading = "Get the full syllabus and counselling call",
  subheading = "Share your details and connect directly with our academic team on WhatsApp or email. We reply within one working day.",
  compact = false,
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

  return (
    <div className="rounded-2xl bg-white border border-line p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <span className="text-[11px] uppercase tracking-wider font-bold text-brand-primary block mb-1">
          Admissions &amp; Counselling Desk
        </span>
        <h3 className="title-1 font-bold text-brand-navy">{heading}</h3>
        <p className="body-4 text-slate mt-1">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor={`enq-name-${source}`} className="text-xs font-bold text-brand-navy">
              Full name *
            </Label>
            <Input
              id={`enq-name-${source}`}
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="h-12 text-base sm:text-sm bg-surface-subtle border-line text-brand-navy"
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={`enq-phone-${source}`} className="text-xs font-bold text-brand-navy">
              Mobile number (WhatsApp) *
            </Label>
            <Input
              id={`enq-phone-${source}`}
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10 digit mobile number"
              className="h-12 text-base sm:text-sm bg-surface-subtle border-line text-brand-navy font-mono"
            />
            {errors.phone && <p className="text-xs text-destructive">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor={`enq-email-${source}`} className="text-xs font-bold text-brand-navy">
              Email address *
            </Label>
            <Input
              id={`enq-email-${source}`}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-12 text-base sm:text-sm bg-surface-subtle border-line text-brand-navy"
            />
            {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={`enq-program-${source}`} className="text-xs font-bold text-brand-navy">
              Program of interest (47 total) *
            </Label>
            <select
              id={`enq-program-${source}`}
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="w-full h-12 rounded-xl border border-line bg-surface-subtle px-3 text-base sm:text-xs font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              <option value="guidance">I need guidance choosing</option>
              <optgroup label="Short Programs (22)">
                {shortPrograms.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.name} ({p.smartFee})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Advanced Diplomas & Certifications (13)">
                {diplomaCatalog.map((d) => (
                  <option key={d.id} value={d.slug}>
                    {d.name} ({d.smartFee})
                  </option>
                ))}
              </optgroup>
              <optgroup label="B.Voc Degrees with MIU (12)">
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
              <Label htmlFor={`enq-qual-${source}`} className="text-xs font-bold text-brand-navy">
                Qualification
              </Label>
              <select
                id={`enq-qual-${source}`}
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full h-12 rounded-xl border border-line bg-surface-subtle px-3 text-base sm:text-xs font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                {qualificationOptions.map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor={`enq-city-${source}`} className="text-xs font-bold text-brand-navy">
                City
              </Label>
              <select
                id={`enq-city-${source}`}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full h-12 rounded-xl border border-line bg-surface-subtle px-3 text-base sm:text-xs font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                {cityOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor={`enq-start-${source}`} className="text-xs font-bold text-brand-navy">
                When to start
              </Label>
              <select
                id={`enq-start-${source}`}
                value={startTiming}
                onChange={(e) => setStartTiming(e.target.value)}
                className="w-full h-12 rounded-xl border border-line bg-surface-subtle px-3 text-base sm:text-xs font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                {startOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        <label className="flex items-start gap-2.5 text-xs text-slate pt-1 cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#0A1540] rounded"
          />
          <span>
            I agree to share my enquiry details with Learners Track under our{" "}
            <Link href="/privacy-policy" className="text-brand-primary font-semibold underline">
              Privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && <p className="text-xs text-destructive">{errors.consent}</p>}

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="btn-sun flex-1 min-h-[48px] px-5 text-sm font-bold inline-flex items-center justify-center gap-2"
          >
            <WhatsappLogo size={18} weight="fill" />
            <span>Send on WhatsApp</span>
          </button>

          <a
            href={mailtoHref}
            className="min-h-[48px] px-5 rounded-xl border border-line bg-surface-subtle hover:bg-brand-tint text-brand-navy text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <EnvelopeSimple size={16} weight="bold" />
            <span>Email support</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate pt-2 border-t border-line">
          <span>We reply within one working day. No fake automated submission.</span>
          <a href="tel:+919646362327" className="inline-flex items-center gap-1 font-bold text-brand-navy hover:underline">
            <Phone size={12} weight="bold" />
            <span>+91 9646362327</span>
          </a>
        </div>
      </form>
    </div>
  );
}
