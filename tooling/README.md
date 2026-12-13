# Local Audit & Verification Tooling

These scripts are excluded from production deployment and kept in `/tooling` for local verification:

- `capture_screens.js`: Launches the built production server (`next start`) and captures Chromium headless screenshots at `390x844`, `768x1024`, and `1440x900` into `docs/audit/` (git-ignored).
- `run_lighthouse.js`: Runs Lighthouse mobile audit against the local production server and writes `docs/audit/lighthouse-report.json`.
- `check_removed.mjs`: Fails with exit code 1 if any pattern or dependency from `REMOVED.md` reappears in `src/` or `package.json`.
- `verify_inventory.mjs`: Asserts exact counts (22 short programs + 13 advanced diplomas + 12 B.Voc = 47 programs; 31 blog posts; 13 cities + 22 Hyderabad program pages) and verifies every route returns HTTP `200` locally.
