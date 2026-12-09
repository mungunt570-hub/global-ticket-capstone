# Deployment Report — Version 1.1

## 1. Release Information
Project: Global Event Ticket Reservation System
Version: 1.1
Release commit: e7b76622837caab31a9e1f0197785b912b5460ce (merge of PR #1)
Pull Request: https://github.com/mungunt570-hub/global-ticket-capstone/pull/1
Deployment date: 2026-12-09 (Worker version created 01:14 UTC)

## 2. Front-end Build
React production bundle: public/assets/app.js
Build command: npm run build
Build result: succeeded on main at e7b7662 (esbuild, 225.1kb)
Bundle size: 230493 bytes

## 3. Continuous Integration
CI run URL: [PR check run on commit b0c8016, and the run on main]
Typecheck / Unit / UI: [counts from the run log]
Integration / Regression / Concurrency / Security: [counts from the run log]
Local results before merge: unit 16/16, UI 9/9, integration 5/5, regression 2/2, concurrency 2/2, security 2/2

## 4. Database Migration
Database: ticket-db
Pre-migration bookmark: 00000018-00000000-0000513c-13a283d6216bdd4099af41f77f72b98e (recorded [UTC time])
Migration: 0002_seat_count_v11.sql
Migration result: applied to production; "No migrations to apply!" afterwards
Existing v1.0 reservation: res-a9d47eb6-b1a3-4f9e-8db3-c7feea9c0d04 was active before; after the migration and after the deployment it is active with seat_count = 1. Two earlier cancelled reservations (res-76435b99..., res-e6039d42...) also read seat_count = 1.

## 5. Continuous Deployment
Deployment method: Manual, instructor-supervised (automated CD not enabled)
Human approval: [professor name, date, how, for: migration, deployment]
CD run URL: Not applicable
Worker version ID: 3df0e08e-04fa-4650-8286-06422dc9bfae
Production URL: https://global-ticket-capstone.2024025.workers.dev

## 6. Production Smoke Tests (read-only, TEST_BASE_URL)
npm run smoke: 6 passed (6) before and after the release
GET /api/health: 200, version 1.1.0 | GET /api/events: 200 JSON, 3 events | GET /api/config: 200 JSON
GET /: 200 text/html with #root | GET /styles.css: 200 text/css | GET /assets/app.js: 200 JavaScript

## 7. Production Browser Verification
[fill in after the browser check: rendering, search, responsive, console errors, network requests (GET only)]

## 8. Security
ADMIN_TOKEN runtime secret: name verified only; the value was never recorded. Unauthenticated POST /api/admin/events returned 401.
Production write testing for v1.1: none. No reservations or cancellations were made during v1.1 verification.
Earlier supervised writes (v1.0 baseline): one test event and one reservation. The ADMIN_TOKEN secret was set three times (versions ce8c931f, 72f32bf1, eced270a) because the first two pasted values did not match.

## 9. Known Issues and Risks
- Two cancelled reservations on the baseline event (2026-12-07 08:42 UTC and 2026-12-08 06:33 UTC) were created outside the recorded procedure; source: [what you found, or "not identified"]. No inventory effect.
- A v1.0 Worker must not be redeployed once reservations with seat_count > 1 exist (its cancellation restores one seat).
- Vitest resets BASE_URL to "/"; tests and CI use TEST_BASE_URL.
- npm audit reports 6 dev-dependency vulnerabilities (1 moderate, 3 high, 2 critical); not remediated.

## 10. Release Conclusion
[Verified / Partially verified]