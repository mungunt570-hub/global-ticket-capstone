# CHG-002: Announcement Banner States and Accessibility

## Motivation
Announcements come from KV via GET /api/config. Today a failed request is swallowed and shown as the default welcome text, so customers cannot tell "no announcement" from "service problem". The banner is a plain paragraph with an aria-label (ignored by most screen readers) and has no tests.

## Measurable benefit
Before: 1 visible state, no semantic region, 0 banner tests.
After: 4 explicit states, a labelled region with a live status message, and at least 6 new tests (5 component, 1 App-level).

## Front-end Changes
- New client/components/Announcement.tsx (state: loading | ready | unavailable).
- App.tsx tracks the announcement state and renders the component.
- CSS for the banner and an unavailable variant.

## Back-end Changes
None. GET /api/config contract is unchanged. No migration.

## Acceptance Criteria
AC-A1 While /api/config is pending, the banner shows "Loading announcement..." with aria-busy="true".
AC-A2 A non-empty announcement is displayed (trimmed).
AC-A3 A null, empty or whitespace announcement shows "Welcome to Global Event Tickets."
AC-A4 If /api/config fails, the banner shows that announcements are temporarily unavailable, and event search and reservation still work.
AC-A5 Announcement text containing HTML is rendered as text, never as elements.
AC-A6 The banner is a labelled region with an "Announcement" heading; the message is a role="status" element; colours meet WCAG AA contrast.
AC-A7 Existing reservation, cancellation and API behaviour is unchanged (all existing suites pass).
AC-A8 After deployment, the read-only smoke test passes and the production banner shows the KV announcement.

## Risks
Existing UI tests may assert the old paragraph; update only expectations that legitimately changed.

## Approval
Status: Proposed
Reviewer: To be assigned
Approval Date: Not yet approved
Implementation may begin only after human approval.