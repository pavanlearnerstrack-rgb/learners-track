# Original Site Parity Audit (PARITY.md)

**Reference Source:** `https://www.learnerstrack.com/` (`sitemap.xml` — 133 URLs crawled into `docs/audit/crawled/`)  
**Scope:** Phase 1 Frontend Complete Architecture  

| Feature / Route Category | Original Site Count / Spec | Current Repo Status | Route / Implementation |
| :--- | :--- | :--- | :--- |
| **Short Technical Programs** | 22 courses across 6 tracks, per-course Smart (`₹5,999–₹7,999`) & Advance (`₹7,999–₹9,999`) fees, tools, durations | **Done** | `/courses`, `/courses/[slug]` (`src/lib/programs.ts`, `src/content/programs/*`) |
| **Advanced Diplomas & Certifications** | 13 MIU diplomas/certifications (`6–12 months`, `₹47,000–₹80,000` + HRMS on counselling) | **Done** | `/advanced-diploma`, `/advanced-diploma/[slug]` (`src/data/diplomas.ts`) |
| **UGC Recognised B.Voc Degrees (MIU)** | 12 specialisations (`3 years`, `6 semesters`, `60/40`, `NSQF L4–L7`, Exit Ladder) | **Done** | `/miu`, `/miu/[slug]` (`src/data/miu.ts`, `TwoPartCurriculum`, `SkillsRatioChart`) |
| **Unified 47-Program Catalogue** | Tabs (`Short 22`, `Diplomas 13`, `B.Voc 12`), search, filters, sort, 3-program compare | **Done** | `/courses` (URL query synced, shadcn `Tabs` + `Sheet` compare drawer) |
| **Smart vs Advance Plans & Matrix** | Interactive program selector updating Smart/Advance fees, chart, 17-row deliverables matrix | **Done** | `/plans` (`FeeBarChart`, desktop matrix + mobile tabbed checklist) |
| **Home Page Sections** | Editorial layout: Announcement bar, Hero search + classroom photo, 3 Paths, Track explorer, Tagline, Why Choose bento, Smart/Advance, MIU 60/40, Demo slot picker, Certificates, MOU colleges, Boost 5X + Benefits + Alumni strip, Blog + 7 FAQs, Syllabus CTA form | **Done** | `/` (`src/app/page.tsx`, `src/components/home/*`) |
| **Free Demo Slot Picker** | Upcoming 3 days + More days, real slots `11:00`, `15:00`, `18:00`, `20:00` IST (`45 mins`) | **Done** | `/book-demo` & Home `JourneyTeaser` (`/admissions` permanently redirects to `/book-demo`) |
| **Academic MOUs & Collaborations** | 4 signed MOUs (VCET Hyderabad, Narayana Nellore, AIMS Women Hyderabad, Anaya) + signing photos | **Done** | `/collaborations` & Home `MOUCollegesTeaser` (`public/uploads/2026-11/*`) |
| **Career & Placement Support** | 200+ hiring partners, 85% rate, 8 alumni companies + 14 static partner logos | **Done** | `/jobs` |
| **Blog & Career Guides** | All 31 articles from `sitemap.xml` with category filters & search | **Done** | `/blog`, `/blog/[slug]` (`src/data/blog.ts` structured block renderer) |
| **Regional Cities & Local Guides** | 13 cities (`Hyderabad`, `New Jersey`, `Secunderabad`, `Warangal`, `Vijayawada`, `Visakhapatnam`, `Bengaluru`, `Chennai`, `Pune`, `Mumbai`, `Delhi NCR`, `Kolkata`, `Imphal`) + 22 `/locations/hyderabad/[course]` pages | **Done** | `/locations`, `/locations/[city]`, `/locations/hyderabad/[course]` |
| **Legal Pages** | Official Privacy Policy, Terms & Conditions, Refund Policy (LT Supercom India Pvt Ltd) | **Done** | `/privacy-policy`, `/terms-and-conditions`, `/refund-policy` + canonical redirects |
| **Verification, Student Portal & Forms** | Honest Phase 1 interim UI (no fake success/login): WhatsApp `submitLead`, `{{lms_url}}`, setup status on `/verify`, Guided FAQ | **Done (Phase 1)** | `/verify`, `/student`, `/career-advisor`, `/contact`, `/refer`, `src/lib/submitLead.ts` (Phase 2 backend deferred per brief) |
