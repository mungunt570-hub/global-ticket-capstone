# Version Evolution

## Governance status

Version 1.1 is implemented on `feature/v1.1-group-reservation` and approved for implementation and local verification. Production release remains separately approval-gated.

- Instructor approval was confirmed by the project owner on 2026-12-02; no instructor name or external approval reference was supplied.
- `docs/change-request-CHG-001.md` and `specs/002-group-reservation/spec.md` record that approval scope.
- No remote migration or deployment is authorized or evidenced.
- Local evidence does not authorize production release.

## Requirement-to-code review

| Requirement | Observed implementation | Evidence status |
|---|---|---|
| Reserve an integer from 1 to 5 | React and Worker both enforce integer values in the inclusive range 1–5. | Unit and React UI evidence pass; manual local quantity 3 passed. |
| Reject invalid quantities | React rejects empty, fractional, below-range, and above-range values before calling the API. Worker independently rejects non-number, non-integer, and out-of-range values with HTTP 400. | Unit evidence covers `0`, `6`, `-1`, `2.5`, numeric strings, nullish values, `NaN`, and `Infinity`. UI evidence covers `0`, `6`, and `2.5`. Manual local `6` returned 400 with no inventory change. |
| Decrement requested inventory atomically | `reserveOne` conditionally subtracts `seatCount` only when enough inventory exists, then conditionally inserts the reservation with the same `seat_count` in one D1 batch. | Manual local quantity 3 passed; automated one-, three-, and five-seat integration plus multi-seat concurrency passed. |
| Return 409 for insufficient inventory | A failed conditional inventory update is classified as `sold_out` when the event exists, and the route returns HTTP 409. React displays a sold-out message without creating a receipt. | React UI and local HTTP integration evidence pass. |
| Restore the exact reserved count | `cancelOne` marks only a matching active reservation cancelled and restores its stored `seat_count` only when the first update changed one row; both statements are in one D1 batch. | Manual quantity 3 plus automated one-, three-, and five-seat cancellation passed; security verifies wrong/reused credentials. |
| Preserve existing v1.0 reservations | Migration `0002_seat_count_v11.sql` adds `seat_count INTEGER NOT NULL DEFAULT 1 CHECK (seat_count BETWEEN 1 AND 5)`, so existing rows receive one seat. Requests with `seatCount: 1` remain accepted and the receipt shape is retained. | Isolated migration and v1.0 regression checks pass. |
| Preserve search, admin, and KV behavior | The group-reservation source changes do not alter search, event administration, or KV services. | Search/UI, admin security, event API, and KV integration checks pass locally. |

## React and API adapter

`client/App.tsx`:

- renders a number input with `min=1`, `max=5`, and `step=1`;
- converts the string input with `Number`, rejects blank/non-integer/out-of-range values, and validates email before calling the API;
- sends the validated number as `seatCount`;
- reports quantity from the server receipt and refreshes D1-backed inventory after reserve/cancel;
- keeps the cancellation credential in React state only, uses a password input, and clears the credential and receipt after successful cancellation.

`client/api.ts` uses same-origin `/api/*` paths and typed request/receipt interfaces. It validates the essential reservation ID and cancellation credential at runtime. If a successful response omits `seatCount`, it falls back to the requested quantity; this preserves a usable receipt but can mask a response-contract defect unless HTTP tests assert the field.

The `MAX_SEATS = 5` comment now reflects the approved v1.1 limit.

## Worker validation and inventory

`src/validation.ts` accepts only JavaScript numbers that are integers from 1 through 5. Numeric strings, fractions, non-finite numbers, and out-of-range values are rejected.

`src/index.ts` validates `seatCount` before creating credentials or mutating D1, passes it to `reserveOne`, and includes it in the HTTP 201 receipt. The health response reports version `1.1.0`.

`src/services/reservations.ts` uses prepared statements and D1 `batch()` for both reservation and cancellation. The conditional `remaining_seats >= seatCount` predicate prevents a request from driving inventory below zero. Wrong, unknown, or reused cancellation credentials leave the first update at zero changes; the guarded restore then changes no inventory and the route returns the existing 404 result.

## Migration and rollback

`migrations/0002_seat_count_v11.sql` is additive and gives legacy rows a default value of 1 with a 1–5 check constraint. The migration has been observed in local D1, but no remote execution is authorized or recorded.

Rolling application code back to v1.0 after group reservations exist is unsafe: the v1.0 cancellation implementation restores one seat, not the stored group quantity. A production release needs an approved forward/rollback strategy; reverting only Worker code is not a safe rollback.

## Test coverage and observed results

### Passing evidence

- `evidence/tests/unit-v1.1.txt`: `npm run test:unit` passed, 1 file and 16 tests.
- `evidence/tests/ui-v1.1.txt`: `npm run test:ui` passed, 1 file and 8 tests.
- `evidence/tests/v1.1-local-verification.md`: one manual local three-seat lifecycle passed, including D1 `seat_count`, inventory decrement/restore, repeat cancellation, wrong credential, and quantity 6 rejection.
- `evidence/tests/v1.1-approved-verification.md` records passing typecheck, build, migration, integration, regression, concurrency, and security checks from 2026-12-02.

### Coverage present in source

- Unit tests accept 1, 2, 3, 4, and 5 and reject the documented invalid runtime values.
- React UI tests cover one-, three-, and five-seat requests, invalid 0/6/2.5, search, escaped rendering, cancellation UI behavior, and 409 presentation.
- Regression source checks the v1.0 one-seat receipt and event shape.
- Security checks administrator rejection plus wrong/reused cancellation credentials for a three-seat reservation.
- Concurrency checks both a one-seat race and competing three-seat requests at capacity five.

### Historical failures and resolved gaps

- `evidence/tests/integration-v1.1.txt` records 3/3 integration tests failing before contract assertions because the test environment observed `BASE_URL` as `/`.
- Regression, concurrency, and security were also recorded as failed before intended assertions for the same localhost-guard problem.
- `tests/helpers/http.ts` now reads `TEST_BASE_URL`, README documents it for local write suites, and all four HTTP suites passed after the change.
- Integration now rejects quantity 6 and verifies real one-, three-, and five-seat lifecycles.
- Concurrency includes competing three-seat requests at capacity five.
- `npm run test:migration` verifies an existing v1.0 row defaults to `seat_count = 1` and restores exactly one seat after migration 0002.
- React UI now covers valid quantities 1, 3, and 5.
- The local production build passed; CI, production smoke, remote migration, and deployment evidence remain absent.
- The two previously documented local artifact IDs were absent when cleanup was approved and inventory was already at full capacity, so no corrective mutation was performed.

## Secret protection review

- Administrator comparison uses `crypto.subtle.timingSafeEqual` after equal-length checking.
- Cancellation credentials contain 128 random bits; only SHA-256 hashes are passed to storage.
- The Worker validates cancellation credential format and returns the same 404 result for unknown, wrong, and reused credentials.
- Request logging records method, route, status, duration, and timestamp only; it does not log bodies, authorization headers, email addresses, or cancellation credentials.
- Unexpected errors return a generic 500 response and do not expose raw exceptions.
- The browser intentionally reveals the cancellation credential in the receipt and temporary form state, but does not persist it in local/session storage and clears it after successful use.
- Reviewed evidence is redacted; no real administrator or cancellation credential was found in it.

## Remaining risks before approval/release

1. The instructor name/external approval reference is not recorded; approval is based on the project owner's confirmation.
2. Production migration/deployment approval, CI, and remote read-only smoke evidence remain absent.
3. Rolling only the Worker back to v1.0 after group reservations exist remains unsafe.
4. The client receipt fallback can hide a missing `seatCount` response field, although integration now requires the field.
5. The repeatable migration test exercises the production cancellation SQL text; future service SQL changes must keep the test synchronized.

## Provenance

- Requirements/governance: `docs/change-request-CHG-001.md`, `specs/002-group-reservation/`, `.specify/memory/constitution.md`
- Implementation: `client/App.tsx`, `client/api.ts`, `src/index.ts`, `src/validation.ts`, `src/services/reservations.ts`, `src/auth.ts`, `src/logging.ts`, `migrations/0001_initial_v1.sql`, `migrations/0002_seat_count_v11.sql`
- Tests: `tests/`
- Observed evidence: `evidence/tests/unit-v1.1.txt`, `evidence/tests/ui-v1.1.txt`, `evidence/tests/integration-v1.1.txt`, `evidence/tests/v1.1-local-verification.md`, `evidence/tests/v1.1-approved-verification.md`
