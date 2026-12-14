"use client";

import React, { useState } from "react";
import Link from "next/link";
import { WhatsappLogo, EnvelopeSimple, CaretDown } from "@phosphor-icons/react";
import { allPrograms } from "@/lib/programs";
import { getLeadLinks, LeadPayload } from "@/lib/submitLead";
import ProgramCombobox, { type ProgramFilter } from "@/components/forms/ProgramCombobox";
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
  programFilter?: ProgramFilter;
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
  heading = "Speak with Admissions",
  subheading = "Share your details to confirm eligibility, fees, and batch dates.",
}: ProgramEnquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [programSlug, setProgramSlug] = useState(defaultProgramSlug);
  const [moreOpen, setMoreOpen] = useState(false);

  const [email, setEmail] = useState("");
  const [qualification, setQualification] = useState("B.Tech / B.E.");
  const [city, setCity] = useState("Hyderabad");
  const [startWhen, setStartWhen] = useState("Immediately");
  const [consent, setConsent] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");

  const selectedProgram = allPrograms.find((p) => p.slug === programSlug);

  const buildPayload = (): LeadPayload => ({
    source,
    name: name.trim(),
    phone: phone.replace(/\D/g, "").replace(/^91/, ""),
    email: email.trim() || undefined,
    program: selectedProgram?.name || programSlug,
    qualification: moreOpen ? qualification : undefined,
    city: moreOpen ? city : undefined,
    startTiming: moreOpen ? startWhen : undefined,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      errs.name = "Enter your full name.";
    }
    const digits = phone.replace(/\D/g, "").replace(/^91/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      errs.phone = "Enter a valid 10 digit WhatsApp number.";
    }
    if (email.trim() && !email.includes("@")) {
      errs.email = "Enter a valid email address.";
    }
    if (!consent) {
      errs.consent = "Please accept the privacy policy.";
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    const { whatsappUrl } = getLeadLinks(buildPayload());
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setNotice("WhatsApp opened with your enquiry details.");
  };

  const mailtoUrl = getLeadLinks(buildPayload()).mailtoUrl;

  return (
    <div className="rounded-xl border border-[#E5E9F0] bg-white p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="heading-3 text-[#101B35]">{heading}</h2>
          <p className="body-4 text-[#687386]">{subheading}</p>
          <div className="pt-2 space-y-1.5 text-xs text-[#596579]">
            <p>WhatsApp desk: <strong className="text-[#101B35]">Direct academic guidance</strong></p>
            <p>Email: <a href="mailto:support@learnerstrack.com" className="text-[#2855C5] hover:underline font-medium">support@learnerstrack.com</a></p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="enq-name" className="text-xs font-semibold text-[#101B35] block">
                Full name *
              </label>
              <input
                id="enq-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-sm text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
              />
              {errors.name && <p className="text-xs text-[#DC2626]">{errors.name}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="enq-phone" className="text-xs font-semibold text-[#101B35] block">
                WhatsApp number *
              </label>
              <input
                id="enq-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10 digit mobile number"
                className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-sm text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
              />
              {errors.phone && <p className="text-xs text-[#DC2626]">{errors.phone}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="enq-program" className="text-xs font-semibold text-[#101B35] block">
              Program of interest *
            </label>
            <ProgramCombobox
              id="enq-program"
              value={programSlug}
              onChange={setProgramSlug}
              programFilter={programFilter}
            />
          </div>

          <div>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1"
            >
              <span>Add more details</span>
              <CaretDown
                size={13}
                weight="bold"
                className={cn("transition-transform", moreOpen && "rotate-180")}
              />
            </button>

            {moreOpen && (
              <div className="mt-3 pt-3 border-t border-[#E5E9F0] grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1">
                  <label htmlFor="enq-email" className="text-xs font-medium text-[#101B35] block">
                    Email address
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[48px] px-3.5 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-sm text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
                  />
                  {errors.email && <p className="text-xs text-[#DC2626]">{errors.email}</p>}
                </div>

                <div className="space-y-1">
                  <label htmlFor="enq-qual" className="text-xs font-medium text-[#101B35] block">
                    Qualification
                  </label>
                  <select
                    id="enq-qual"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-sm text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
                  >
                    {qualificationOptions.map((q) => (
                      <option key={q} value={q}>{q}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="enq-city" className="text-xs font-medium text-[#101B35] block">
                    City
                  </label>
                  <select
                    id="enq-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-sm text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
                  >
                    {cityOptions.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="enq-start" className="text-xs font-medium text-[#101B35] block">
                    Start timeline
                  </label>
                  <select
                    id="enq-start"
                    value={startWhen}
                    onChange={(e) => setStartWhen(e.target.value)}
                    className="w-full min-h-[48px] px-3 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-sm text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
                  >
                    {startOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          <label className="flex items-start gap-2.5 text-xs text-[#596579] cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 accent-[#2855C5]"
            />
            <span>
              I agree to share my enquiry under the{" "}
              <Link href="/privacy-policy" className="text-[#2855C5] hover:underline">
                Privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.consent && <p className="text-xs text-[#DC2626]">{errors.consent}</p>}

          {notice && (
            <div className="p-3 rounded-lg bg-[#EEF2FA] border border-[#D4E0F7] text-xs text-[#101B35]">
              {notice}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="submit"
              className="btn-primary min-h-[48px] px-5 py-2.5 text-sm inline-flex items-center justify-center gap-2"
            >
              <WhatsappLogo size={17} weight="fill" />
              <span>Send on WhatsApp</span>
            </button>
            <a
              href={mailtoUrl}
              className="btn-secondary min-h-[48px] px-5 py-2.5 text-sm inline-flex items-center justify-center gap-2"
            >
              <EnvelopeSimple size={16} weight="bold" />
              <span>Email support</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
