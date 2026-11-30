# v1.1 evolution notes (template)

- Frozen v1.0 SHA / browser evidence:
- Approved CHG-001 / reviewer / date:
- Feature branch and PR:
- Migration 0002 local backward-compatibility query evidence:
- React quantity input change and UI test evidence:
- Atomic D1 changes and old-row preservation:
- Failure/rollback risks and actual decision:
# Version 1.1 Change Impact Analysis (CHG-001)

| Component / File | Required change | Verification |
|---|---|---|
| client/App.tsx | Seat quantity input, confirmation, errors | UI test |
| client/api.ts | Typed seatCount request | API contract test |
| client/search.ts | Preserve existing search | Regression test |
| client/main.tsx | Preserve React mounting | Browser check |
| public/styles.css | Style input and error messages | Accessibility check |
| src/validation.ts | Validate integers 1-5 | Unit test |
| src/index.ts | Handle updated requests and responses | Integration test |
| src/services/reservations.ts | Quantity-based booking and cancellation | Integration / concurrency tests |
| migrations/0002_seat_count_v11.sql | Add seat_count | Migration test |
| src/auth.ts | Preserve authentication | Security test |
| .github/workflows/ | Verify changed code and tests | CI |
| docs/, wiki/ | Document changes and actual evidence | Review |

## Dependency chain
React quantity input -> client/api.ts -> POST /api/reservations -> Worker validation
-> reservation service -> D1 seat_count + inventory -> HTTP 201 -> React confirmation
-> cancellation -> restore reserved quantity -> React refetches GET /api/events

## Rollback risk
Redeploying the v1.0 Worker after v1.1 reservations exist is not safe by assumption:
v1.0 cancellation always restores one seat, so a 3-seat reservation would restore
only 1. Code rollback and data compatibility are addressed in Session 4.
