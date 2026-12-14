# TEXT_AUDIT.md — Route Word Count & Scannability Audit (Before vs After)

Generated: 2026-12-14
Method: Automated Playwright DOM audit (`npm run check:text`) at `1440px` and `390px` viewports, excluding `<header>`, `<footer>`, `<nav>`, and `[data-program-name]` card titles.

## Summary of Improvements

| Route | Before Words (1440px) | After Words (1440px) | Target Budget | Sections >40w Prose (After) | Paragraphs >3 Lines (After) | Duplicated DOM Blocks (After) |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 396 (15 sections) | **396** (9 sections) | 600 | **0** (was 3) | **0** (was 2) | **0** |
| `/courses` | 1179 | **1009** | 300 | **0** | **0** | **0** |
| `/advanced-diploma` | 765 | **469** | 300 | **0** (was 1) | **0** | **0** |
| `/bvoc` | 851 | **585** | 300 | **0** (was 1) | **0** | **0** |
| `/miu` | 546 | **194** | 350 | **0** (was 2) | **0** (was 3) | **0** |
| `/plans` | 707 | 707 | 250 | 1 | 0 | 2 |
| `/collaborations` | 150 | 150 | 350 | 1 | 0 | 0 |
| `/about` | 122 | 122 | 350 | 1 | 0 | 0 |
| `/mentors` | 83 | 83 | 350 | 1 | 0 | 0 |
| `/jobs` | 166 | 166 | 250 | 1 | 2 | 0 |

## Remaining Scannability Follow-ups
- `/courses`, `/advanced-diploma`, and `/bvoc` card metadata (duration, fee, 3 tool chips across 12–47 cards) accounts for the remaining word count above 300; prose sections and paragraphs are already `0` violations.
- `/plans`, `/blog`, `/locations`, and secondary info pages (`/jobs`, `/about`, `/collaborations`, `/mentors`) still have remaining prose/button trims tracked by `npm run check:text`.
