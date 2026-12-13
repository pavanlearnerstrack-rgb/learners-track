# Academic Review & Placeholder Sign-Off Log (REVIEW.md)

**Entity:** Learners Track (LT Supercom India Pvt Ltd)  
**India Headquarters:** Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills, Hyderabad 500082  
**USA Office:** 231 Hackensack Plank Road, Weehawken, New Jersey 07086  
**Academic Partner:** Manipur International University (MIU) — UGC Recognised  
**Date of Phase 1 Audit:** December 2026  

---

## 1. Governance Rules Applied
1. **Source of Truth:** Program names, tracks, durations, live hours, tool lists, and tuition fees are pulled from `https://www.learnerstrack.com/` across all 22 short programs, 13 Advanced Diplomas, and 12 B.Voc specialisations.
2. **No Invented Claims:** Unverified average package numbers, `"120+ active roles"`, fake sample credential IDs, `"tamper proof"` / `"cryptographic QR"` wording, invented refund FAQs, and arbitrary batch timings have been permanently deleted (tracked in `REMOVED.md`).
3. **Testimonials Removed:** Zero testimonial sections, fake quotes, or `{{testimonial}}` placeholders exist anywhere in the codebase.

---

## 2. Drafted Content Flagged for Academic Team Approval (`reviewed: false`)

| Scope | File(s) | Fields Requiring Academic Review | Status |
| :--- | :--- | :--- | :--- |
| **22 Short Programs** | `src/content/programs/*.ts` | Module-by-module topic outlines (6 to 12 modules), `whoIsThisFor`, `prerequisites`, capstone project briefs, program-specific FAQs | `reviewed: false` |
| **13 MIU Advanced Diplomas** | `src/data/diplomas.ts` | Standardised module breakdowns aligned to crawled summaries, full tool lists, FAQs | Derived from crawled pages; curriculum sign-off recommended |
| **12 MIU B.Voc Degrees** | `src/data/miu.ts` | Semester-by-semester subject outlines (Semesters 1–6), lab modules, 3-year total fee confirmation (`₹1,80,000 total programme fee`) | `reviewed: false` |
| **MIU Fee Basis** | `src/app/miu/page.tsx` & `src/app/miu/[slug]/page.tsx` | All 12 B.Voc pages currently display the crawled single figure `₹1,80,000` (displayed once in fee blocks rather than unlabelled "From" pills per card); confirm semester instalment breakdown with MIU | Pending finance confirmation |

---

## 3. Active Placeholders & Phase 2 Handoff Items

| Placeholder / Surface | Location | Current Interim Behaviour | Phase 2 Requirement |
| :--- | :--- | :--- | :--- |
| `{{lms_url}}` | `src/app/student/page.tsx` | Reads `NEXT_PUBLIC_LMS_URL`; when unset, displays `"{{lms_url}}"` badge in dev and directs learners to WhatsApp/email support in production | Supply real external LMS URL or integrate Auth.js / managed student auth |
| `{{syllabus_pdf}}` | `src/components/course/CourseDetailView.tsx` | Static `"Download syllabus"` PDF links remain hidden until real per-course PDFs are uploaded; `#enquiry-form` captures syllabus requests via WhatsApp | Upload verified PDF syllabi into storage / `public/syllabus/` |
| Certificate Verification (`/verify`) | `src/app/verify/page.tsx` | Displays `"Verification is being set up"` with email (`support@learnerstrack.com`) and WhatsApp manual verification + authentic certificate samples | Connect Postgres certificate lookup (`12+` char public codes, rate-limited) |
| Lead & Enquiry Forms | `src/lib/submitLead.ts`, `/book-demo`, `/contact`, `/refer`, Footer | Prefills structured WhatsApp message to `+91 9646362327` (`Send on WhatsApp`) with `mailto:support@learnerstrack.com` fallback | Swap `submitLead()` to POST verified JSON payload (Turnstile + Upstash rate limit + Postgres + Resend email) |
| Guided Career FAQ | `src/app/career-advisor/page.tsx` | Explicitly labelled as **Guided FAQ & Program Finder** | Optionally connect server-side LLM API with strict system prompt |
