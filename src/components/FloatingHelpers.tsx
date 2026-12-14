"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { GraduationCap, X, Minus, ChatText, WhatsappLogo, EnvelopeSimple } from "@phosphor-icons/react";
import { allPrograms } from "@/lib/programs";
import { submitLead, getLeadLinks } from "@/lib/submitLead";
import ProgramCombobox from "@/components/forms/ProgramCombobox";

const SESSION_KEY = "lt_enquiry_widget_open";

export default function FloatingHelpers() {
  const [open, setOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState("guidance");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState("");

  const panelRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(SESSION_KEY);
      if (saved === "1") setOpen(true);
    } catch {
      // ignore storage errors
    }

    const onOpenAdvisor = () => {
      setOpen(true);
      setFormOpen(true);
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
    };
    window.addEventListener("lt:open-advisor", onOpenAdvisor);
    return () => window.removeEventListener("lt:open-advisor", onOpenAdvisor);
  }, []);

  const persistOpen = (next: boolean) => {
    setOpen(next);
    if (!next) setFormOpen(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, next ? "1" : "0");
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    if (!open) return;
    if (formOpen) nameInputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        persistOpen(false);
      } else if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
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
  }, [open, formOpen]);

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
      errs.name = "Enter your full name.";
    }
    const digits = phone.replace(/\D/g, "").replace(/^91/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) {
      errs.phone = "Enter a valid 10 digit WhatsApp number.";
    }
    if (email.trim() && !email.includes("@")) {
      errs.email = "Enter a valid email address.";
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    submitLead(buildPayload());
    setStatusMessage("WhatsApp opened with your enquiry details.");
  };

  const mailtoHref = getLeadLinks(buildPayload()).mailtoUrl;

  if (!open) {
    return (
      <div className="fixed bottom-20 md:bottom-5 right-4 sm:right-5 z-40">
        <button
          type="button"
          onClick={() => persistOpen(true)}
          aria-label="Need help choosing?"
          className="h-12 w-12 sm:w-auto sm:h-11 sm:px-4 rounded-full bg-white text-[#101B35] border border-[#E5E9F0] shadow-lg hover:border-[#2855C5] inline-flex items-center justify-center gap-2 text-xs font-semibold transition-colors"
        >
          <GraduationCap size={18} weight="bold" className="text-[#2855C5] shrink-0" />
          <span className="hidden sm:inline">Need help choosing?</span>
        </button>
      </div>
    );
  }

  return (
    <aside
      ref={panelRef}
      role="dialog"
      aria-label="Program guidance and enquiry"
      className="fixed bottom-0 sm:bottom-5 right-0 sm:right-5 z-50 w-full sm:w-[320px] bg-white text-[#101B35] border border-[#E5E9F0] rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden motion-safe:animate-in fade-in slide-in-from-bottom-2 duration-200"
    >
      <div className="px-4 py-3 border-b border-[#E5E9F0] bg-[#F5F7FB] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <GraduationCap size={17} weight="bold" className="text-[#2855C5] shrink-0" />
          <span className="text-xs font-semibold text-[#101B35] truncate">Admissions Guidance</span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => persistOpen(false)}
            aria-label="Minimise widget"
            className="w-8 h-8 rounded-lg text-[#687386] hover:text-[#101B35] hover:bg-white inline-flex items-center justify-center"
          >
            <Minus size={14} weight="bold" />
          </button>
          <button
            type="button"
            onClick={() => persistOpen(false)}
            aria-label="Close widget"
            className="w-8 h-8 rounded-lg text-[#687386] hover:text-[#101B35] hover:bg-white inline-flex items-center justify-center"
          >
            <X size={14} weight="bold" />
          </button>
        </div>
      </div>

      {!formOpen ? (
        <div className="p-4 space-y-3.5">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[#101B35]">
              Need help choosing your program?
            </h2>
            <p className="text-xs text-[#687386]">
              Our admissions team will guide you.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/courses"
              onClick={() => persistOpen(false)}
              className="btn-secondary min-h-[42px] px-3 py-2 text-xs inline-flex items-center justify-center text-center"
            >
              Explore Programs
            </Link>
            <button
              type="button"
              onClick={() => {
                setStatusMessage("");
                setFormOpen(true);
              }}
              className="btn-primary min-h-[42px] px-3 py-2 text-xs inline-flex items-center justify-center gap-1.5"
            >
              <ChatText size={14} weight="bold" />
              <span>Send Enquiry</span>
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="p-4 space-y-3 max-h-[75dvh] overflow-y-auto">
          <div className="space-y-1">
            <label htmlFor="lt-widget-name" className="text-xs font-medium text-[#101B35] block">
              Full name *
            </label>
            <input
              ref={nameInputRef}
              id="lt-widget-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full min-h-[42px] px-3 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-xs text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
            />
            {errors.name && <p className="text-[11px] text-[#DC2626]">{errors.name}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="lt-widget-phone" className="text-xs font-medium text-[#101B35] block">
              WhatsApp number *
            </label>
            <input
              id="lt-widget-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="10 digit mobile number"
              className="w-full min-h-[42px] px-3 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-xs text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
            />
            {errors.phone && <p className="text-[11px] text-[#DC2626]">{errors.phone}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="lt-widget-program" className="text-xs font-medium text-[#101B35] block">
              Program of interest
            </label>
            <ProgramCombobox
              id="lt-widget-program"
              value={program}
              onChange={setProgram}
              includeGuidanceOption
              compact
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="lt-widget-email" className="text-xs font-medium text-[#101B35] block">
              Email (optional)
            </label>
            <input
              id="lt-widget-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full min-h-[42px] px-3 rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-xs text-[#101B35] focus:border-[#2855C5] focus:bg-white focus:outline-none"
            />
            {errors.email && <p className="text-[11px] text-[#DC2626]">{errors.email}</p>}
          </div>

          {statusMessage && (
            <div className="p-2.5 rounded-lg bg-[#EEF2FA] border border-[#D4E0F7] text-[11px] text-[#101B35] space-y-1">
              <p className="font-medium">{statusMessage}</p>
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1 text-[#2855C5] font-semibold hover:underline"
              >
                <EnvelopeSimple size={12} weight="bold" />
                <span>Or send by email</span>
              </a>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary min-h-[44px] w-full text-xs inline-flex items-center justify-center gap-1.5"
          >
            <WhatsappLogo size={15} weight="fill" />
            <span>Submit Enquiry</span>
          </button>
        </form>
      )}
    </aside>
  );
}
