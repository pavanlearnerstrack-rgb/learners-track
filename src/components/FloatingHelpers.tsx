"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  GraduationCap,
  X,
  Minus,
  ArrowRight,
  WhatsappLogo,
  EnvelopeSimple,
  ChatText,
} from "@phosphor-icons/react";
import { allPrograms, shortPrograms, diplomaCatalog, bvocCatalog } from "@/lib/programs";
import { submitLead, getLeadLinks } from "@/lib/submitLead";

const SESSION_KEY = "lt_enquiry_widget_minimised";

export default function FloatingHelpers() {
  const [minimised, setMinimised] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("guidance");
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmationText, setConfirmationText] = useState("");

  const panelRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(SESSION_KEY);
      if (saved === "1") {
        setMinimised(true);
      } else if (saved === null && window.innerWidth < 640) {
        setMinimised(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistMinimised = (next: boolean) => {
    setMinimised(next);
    if (next) setFormOpen(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, next ? "1" : "0");
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (!formOpen) return;
    nameInputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFormOpen(false);
      } else if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [formOpen]);

  const selectedProgramObj = allPrograms.find((p) => p.slug === program);

  const buildPayload = () => ({
    source: "course-enquiry" as const,
    name: name.trim(),
    phone: phone.replace(/\D/g, "").replace(/^91/, ""),
    email: email.trim() || undefined,
    program:
      program === "guidance"
        ? "I need guidance choosing"
        : selectedProgramObj?.name || program,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      errs.name = "Please enter your full name";
    }
    const digits = phone.replace(/\D/g, "").replace(/^91/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      errs.phone = "Enter a valid 10 digit WhatsApp number";
    }
    if (!email.trim() || !email.includes("@")) {
      errs.email = "Enter a valid email address";
    }
    if (!consent) {
      errs.consent = "Please accept the privacy notice to continue";
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    submitLead(buildPayload());
    setConfirmationText("Continue on WhatsApp to send your enquiry");
  };

  const mailtoHref = getLeadLinks(buildPayload()).mailtoUrl;

  if (minimised) {
    return (
      <div className="fixed bottom-[4.75rem] md:bottom-5 right-4 sm:right-5 z-40">
        <button
          type="button"
          onClick={() => persistMinimised(false)}
          aria-label="Open admissions enquiry assistant"
          className="min-h-[44px] px-4 py-2.5 rounded-full bg-white text-[#101B35] border border-[#E6EAF1] shadow-[0_8px_24px_-6px_rgba(16,27,53,0.16)] hover:border-[#2855C5] inline-flex items-center gap-2 text-xs font-semibold transition-colors"
        >
          <span className="w-6 h-6 rounded-full bg-[#EEF2FA] text-[#2855C5] inline-flex items-center justify-center shrink-0">
            <GraduationCap size={14} weight="bold" />
          </span>
          <span>Admissions Enquiry</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      ref={panelRef}
      role="region"
      aria-label="Admissions enquiry assistant"
      className="fixed bottom-[4.75rem] md:bottom-5 right-4 sm:right-5 z-40 w-[calc(100vw-2rem)] max-w-[356px] bg-white text-[#101B35] border border-[#E6EAF1] rounded-2xl shadow-[0_14px_38px_-10px_rgba(16,27,53,0.18)] overflow-hidden"
    >
      {/* Top Bar */}
      <div className="px-4 py-3 border-b border-[#E6EAF1] bg-[#F6F8FC] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#EEF2FA] border border-[#DCE4F5] text-[#2855C5] flex items-center justify-center shrink-0">
            <GraduationCap size={17} weight="bold" />
          </div>
          <div className="min-w-0">
            <span className="text-xs font-semibold text-[#101B35] block truncate">
              Admissions Desk
            </span>
            <span className="text-[11px] text-[#596579] block truncate">
              Learners Track Guidance
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => persistMinimised(true)}
            aria-label="Minimise admissions enquiry widget"
            className="w-8 h-8 rounded-lg text-[#596579] hover:text-[#101B35] hover:bg-white inline-flex items-center justify-center transition-colors"
          >
            <Minus size={15} weight="bold" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (formOpen) {
                setFormOpen(false);
              } else {
                persistMinimised(true);
              }
            }}
            aria-label={formOpen ? "Close enquiry form" : "Close admissions enquiry widget"}
            className="w-8 h-8 rounded-lg text-[#596579] hover:text-[#101B35] hover:bg-white inline-flex items-center justify-center transition-colors"
          >
            <X size={15} weight="bold" />
          </button>
        </div>
      </div>

      {/* Body */}
      {!formOpen ? (
        <div className="p-4 sm:p-5 space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-sm font-semibold text-[#101B35] leading-snug">
              Not sure which program is right for you?
            </h2>
            <p className="text-xs text-[#596579] leading-relaxed">
              Explore our learning pathways and find the right program for your career goals.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/courses"
              className="btn-secondary min-h-[42px] px-3 py-2 text-xs inline-flex items-center justify-center gap-1 text-center"
            >
              <span>Explore Programs</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setConfirmationText("");
                setFormOpen(true);
              }}
              className="btn-primary min-h-[42px] px-3 py-2 text-xs inline-flex items-center justify-center gap-1.5"
            >
              <ChatText size={14} weight="bold" />
              <span>Send an Enquiry</span>
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="p-4 sm:p-5 space-y-3 max-h-[75dvh] overflow-y-auto"
        >
          <div className="space-y-1">
            <label htmlFor="widget-name" className="text-xs font-semibold text-[#101B35] block">
              Full Name
            </label>
            <input
              ref={nameInputRef}
              id="widget-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full h-10 px-3 rounded-lg bg-white border border-[#D8DFEC] text-base sm:text-xs text-[#101B35] placeholder:text-[#7A869B] focus:outline-none focus:border-[#2855C5]"
            />
            {errors.name && <p className="text-[11px] text-red-600 font-medium">{errors.name}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="widget-phone" className="text-xs font-semibold text-[#101B35] block">
              WhatsApp Number
            </label>
            <input
              id="widget-phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10 digit mobile number"
              className="w-full h-10 px-3 rounded-lg bg-white border border-[#D8DFEC] text-base sm:text-xs text-[#101B35] placeholder:text-[#7A869B] focus:outline-none focus:border-[#2855C5] tabular-nums"
            />
            {errors.phone && <p className="text-[11px] text-red-600 font-medium">{errors.phone}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="widget-email" className="text-xs font-semibold text-[#101B35] block">
              Email Address
            </label>
            <input
              id="widget-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-10 px-3 rounded-lg bg-white border border-[#D8DFEC] text-base sm:text-xs text-[#101B35] placeholder:text-[#7A869B] focus:outline-none focus:border-[#2855C5]"
            />
            {errors.email && <p className="text-[11px] text-red-600 font-medium">{errors.email}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="widget-program" className="text-xs font-semibold text-[#101B35] block">
              Program of Interest
            </label>
            <select
              id="widget-program"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className="w-full h-10 px-3 rounded-lg bg-white border border-[#D8DFEC] text-base sm:text-xs text-[#101B35] focus:outline-none focus:border-[#2855C5]"
            >
              <option value="guidance">I need guidance choosing</option>
              <optgroup label="Short Programs (22)">
                {shortPrograms.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.name} ({p.smartFee})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Advanced Diplomas (13)">
                {diplomaCatalog.map((d) => (
                  <option key={d.id} value={d.slug}>
                    {d.name} ({d.smartFee})
                  </option>
                ))}
              </optgroup>
              <optgroup label="B.Voc Degrees (12)">
                {bvocCatalog.map((b) => (
                  <option key={b.id} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <label className="flex items-start gap-2 text-[11px] text-[#596579] cursor-pointer pt-0.5">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#2855C5] rounded"
            />
            <span>
              I agree to share my details under the{" "}
              <Link href="/privacy-policy" className="text-[#2855C5] font-semibold underline">
                Privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.consent && <p className="text-[11px] text-red-600 font-medium">{errors.consent}</p>}

          <button
            type="submit"
            className="btn-primary min-h-[44px] w-full px-4 text-xs inline-flex items-center justify-center gap-2"
          >
            <WhatsappLogo size={16} weight="fill" />
            <span>Submit Enquiry</span>
            <ArrowRight size={13} weight="bold" />
          </button>

          {confirmationText && (
            <div className="p-3 rounded-xl bg-[#EEF2FA] border border-[#DCE4F5] space-y-1.5 text-center">
              <p className="text-xs font-semibold text-[#101B35]">{confirmationText}</p>
              <a
                href={mailtoHref}
                className="text-[11px] font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1"
              >
                <EnvelopeSimple size={13} weight="bold" />
                <span>Or send via email</span>
              </a>
            </div>
          )}
        </form>
      )}
    </aside>
  );
}
