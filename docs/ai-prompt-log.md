# AI Prompt Log — OpenClaw main agent (project: global-ticket-capstone)

| # | Date | Task given to OpenClaw | What OpenClaw did | Files changed | What I verified myself |
|---|------|------------------------|-------------------|---------------|------------------------|
| 1 | [date] | Lab 0 read-only preflight (project path, files, scripts, risks) | Reported repo structure, bindings, scripts and setup risks; changed nothing | none | Compared with my own file listing; fixed the deleted `.dev.vars.example` and the placeholder IDs |
| 2 | 2026-11-30 14:54 | Review CHG-001 and propose the v1.1 specification (read-only) | Proposed AC list and 4 open approval points | none | Compared with the PDF's AC-01..AC-12; decided the open points with my instructor |
| 3 | 2026-11-30 16:39 | Update stale v1.0 tests to v1.1 quantity rules | Edited the unit and UI tests (accept 1–5, reject 0/6/2.5, 3-seat UI test) | tests/unit/validation.test.ts, tests/ui/App.test.tsx | Read the diff; re-ran typecheck, unit (16/16) and UI tests myself |
| 4 | [date] | Fix reserveOne for seatCount; check cancelOne | Made reservation atomic by quantity; confirmed cancelOne restores stored seat_count | src/services/reservations.ts, src/index.ts, src/validation.ts | Read the diff; tested real D1: reserve 3 → 97, cancel → 100, repeat/wrong-token cancel 404, quantity 6 → 400 |
| 5 | [date] | Phase 1 local verification (API + D1 checks) | Ran manual checks, recorded evidence, reported test-harness failure | evidence/tests/v1.1-local-verification.md | Read the evidence file; found the BASE_URL/Vitest cause myself and renamed to TEST_BASE_URL |
| 6 | [date] | Diagnose `/api/events` 500 | Found `remote: true` in wrangler.jsonc pointing dev at the remote D1 | none | Fixed wrangler.jsonc myself; confirmed local 200 |
| 7 | 2026-12-02 | Approved implementation phase (harness fix, new tests, migration test, wiki, evidence) | Added TEST_BASE_URL, 5-seat and concurrency/security tests, migration test, health 1.1.0 | tests/, README, package.json, wiki, evidence | [confirm: I reviewed the diff and re-ran all suites] |
| 8 | 2026-12-09 | CHG-002 read-only review | Stopped: branch and CHG file didn't exist; reported getAnnouncement behaviour | none | Created the branch and CHG-002 myself |
| 9 | 2026-12-09 15:06 | Implement CHG-002 (announcement banner states) test-first | Wrote Announcement component, CSS, 8 component tests, App test (18/18) | client/components/Announcement.tsx, client/App.tsx, public/styles.css, tests/ui/* | [confirm: read the diff; re-ran typecheck and UI tests] |

## Human verification and limits
- I reviewed each agent diff before committing; I made all commits, pushes, merges and deployments myself.
- All production commands were run by me with instructor approval; the agent had no remote access.
- No secrets, cancellation codes or tokens were given to or stored by the agent.
- I also used a separate AI chat assistant (Claude) to adapt lab commands to PowerShell and interpret outputs.