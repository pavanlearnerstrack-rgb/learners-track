"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { CaretDown, MagnifyingGlass, Check } from "@phosphor-icons/react";
import { allPrograms, type ProgramKind } from "@/lib/programs";
import { cn } from "@/lib/utils";

export type ProgramFilter = "all" | ProgramKind;

interface ProgramComboboxProps {
  value: string;
  onChange: (slug: string) => void;
  programFilter?: ProgramFilter;
  includeGuidanceOption?: boolean;
  id?: string;
  ariaLabel?: string;
  placeholder?: string;
  compact?: boolean;
}

const GROUP_LABELS: Record<ProgramKind, string> = {
  short: "Short programs (22)",
  diploma: "Advanced diplomas (13)",
  bvoc: "B.Voc degrees (12)",
};

export default function ProgramCombobox({
  value,
  onChange,
  programFilter = "all",
  includeGuidanceOption = false,
  id,
  ariaLabel = "Program of interest",
  placeholder = "Select a program",
  compact = false,
}: ProgramComboboxProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const scoped = useMemo(
    () =>
      programFilter === "all"
        ? allPrograms
        : allPrograms.filter((p) => p.kind === programFilter),
    [programFilter]
  );

  const selectedLabel = useMemo(() => {
    if (includeGuidanceOption && value === "guidance") {
      return "I need guidance choosing";
    }
    const found = scoped.find((p) => p.slug === value) || allPrograms.find((p) => p.slug === value);
    return found ? found.name : placeholder;
  }, [value, scoped, includeGuidanceOption, placeholder]);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const kinds: ProgramKind[] =
      programFilter === "all" ? ["short", "diploma", "bvoc"] : [programFilter];

    return kinds
      .map((kind) => ({
        kind,
        label: GROUP_LABELS[kind],
        items: scoped.filter(
          (p) =>
            p.kind === kind &&
            (!q || p.name.toLowerCase().includes(q) || p.track.toLowerCase().includes(q))
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [query, programFilter, scoped]);

  useEffect(() => {
    if (!open) return;
    searchRef.current?.focus();

    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "w-full rounded-lg border border-[#E5E9F0] bg-[#F5F7FB] text-left text-[#101B35] flex items-center justify-between gap-2 transition-colors focus:border-[#2855C5] focus:bg-white focus:outline-none",
          compact ? "min-h-[42px] px-3 text-xs" : "min-h-[48px] px-3.5 text-sm"
        )}
      >
        <span className={cn("truncate", !value && "text-[#687386]")}>
          {selectedLabel}
        </span>
        <CaretDown
          size={14}
          weight="bold"
          className={cn("text-[#687386] shrink-0 transition-transform", open && "rotate-180")}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 mt-1.5 z-50 rounded-xl border border-[#E5E9F0] bg-white shadow-xl overflow-hidden">
          <div className="p-2 border-b border-[#E5E9F0] bg-[#F5F7FB] flex items-center gap-2">
            <MagnifyingGlass size={14} className="text-[#687386] shrink-0" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search programs..."
              aria-label="Filter programs"
              className="w-full bg-transparent text-xs text-[#101B35] placeholder:text-[#687386] focus:outline-none"
            />
          </div>

          <div className="max-h-56 overflow-y-auto p-1.5 space-y-2">
            {includeGuidanceOption && (!query.trim() || "guidance".includes(query.toLowerCase())) && (
              <button
                type="button"
                onClick={() => {
                  onChange("guidance");
                  setOpen(false);
                  setQuery("");
                }}
                className={cn(
                  "w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between transition-colors",
                  value === "guidance"
                    ? "bg-[#EEF2FA] text-[#2855C5] font-semibold"
                    : "text-[#101B35] hover:bg-[#F5F7FB]"
                )}
              >
                <span>I need guidance choosing</span>
                {value === "guidance" && <Check size={13} weight="bold" />}
              </button>
            )}

            {filteredGroups.length === 0 ? (
              <p className="px-3 py-4 text-xs text-[#687386] text-center">No matching programs.</p>
            ) : (
              filteredGroups.map((group) => (
                <div key={group.kind} className="space-y-0.5">
                  <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#2855C5]">
                    {group.label}
                  </div>
                  {group.items.map((item) => {
                    const isSelected = value === item.slug;
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => {
                          onChange(item.slug);
                          setOpen(false);
                          setQuery("");
                        }}
                        className={cn(
                          "w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors",
                          isSelected
                            ? "bg-[#EEF2FA] text-[#2855C5] font-semibold"
                            : "text-[#101B35] hover:bg-[#F5F7FB]"
                        )}
                      >
                        <span className="truncate">{item.name}</span>
                        {isSelected && <Check size={13} weight="bold" className="shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
