# INC-001 — Group reservation inventory mismatch

## Summary

During the v1.1 group-reservation work, the original v1.0 reservation service
always decreased and restored inventory by one seat. Reusing that logic for a
multi-seat reservation would make the reservation receipt and D1 inventory
disagree.

- Environment: local development and local D1 verification
- Customer impact: none in production; the defect was found before release
- Sensitive data: no email, authorization header, or cancellation code is here

## Reproduction and evidence

The v1.0 implementation used fixed `- 1` and `+ 1` inventory updates and did
not store a seat quantity. A three-seat reservation therefore could not be
represented or cancelled correctly.

The corrected local verification journey was:

1. Create an event with 100 remaining seats.
2. Reserve 3 seats and confirm D1 reports 97.
3. Cancel with the valid one-time code and confirm D1 returns to 100.
4. Confirm a wrong or reused code returns HTTP 404 without restoring again.
5. Confirm a quantity of 6 returns HTTP 400.

This is recorded in `docs/ai-prompt-log.md` and `evidence/tests/`. No request ID
was captured because request-ID correlation is not implemented yet.

## Root cause

The v1.0 model assumed every reservation contained exactly one seat. The v1.1
contract introduced `seatCount`, so the transaction also had to use and persist
that quantity for cancellation.

## Fix

- Added `seat_count` with a default of 1 for backward compatibility.
- Subtract `seatCount` only when enough seats remain.
- Store `seatCount` with the reservation in the same D1 batch.
- Restore the stored `seat_count` exactly once during cancellation.
- Keep parameterized SQL and hash-based cancellation-code matching.

## Regression prevention

- Unit tests accept only integer quantities 1–5.
- UI tests cover 1, 3, and 5; invalid 0, 6, and 2.5; and HTTP 409.
- Integration tests verify 3- and 5-seat reserve/cancel inventory changes.
- Concurrency tests protect against overselling.
- Security tests prevent wrong/reused codes from restoring inventory twice.
- The v1.0 regression test verifies `seatCount=1` and the existing event shape.

## Current verification

Re-run on 2026-12-09:

- `npm run typecheck` — PASS
- `npm run build` — PASS (`public/assets/app.js`, 225.6 KB)
- `npm run test:unit` — PASS, 16/16 tests
- `npm run test:ui` — PASS, 18/18 tests

## Follow-up

Add a generated request ID to every Worker response and structured log entry so
a future customer-visible failure can be correlated directly with its log.
