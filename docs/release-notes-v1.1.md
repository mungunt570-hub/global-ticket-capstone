# v1.1 Release Notes

- Release status: deployed
- Package version: `1.1.0`
- Deployed commit: `e0c1be5`
- Production URL: <https://global-ticket-capstone.2024025.workers.dev>
- Cloudflare Worker version: `5835442d-ddf4-48f3-9b0d-fb3a953d0683`
- Deployment date: 2026-12-09

## Features

- Reserve 1–5 seats in one request.
- Atomically decrement D1 inventory by the requested quantity.
- Restore the exact stored quantity after a valid cancellation.
- Preserve compatibility with v1.0 one-seat reservations.
- Search and select events in the React interface.
- Display friendly validation, sold-out, not-found, and server errors.
- Disable reservation and cancellation controls while a request is pending.
- Display the public announcement in loading, ready, empty, and unavailable
  states without blocking event or reservation functionality.
- Responsive dark ticket-card design with visible keyboard focus states.

## Security and reliability

- React safely renders untrusted text; `dangerouslySetInnerHTML` is not used.
- Server validation enforces integer seat quantities from 1 through 5.
- D1 statements use placeholders and `.bind()`.
- Admin-token comparison is constant-time.
- Cancellation codes are stored as SHA-256 hashes, shown only in temporary UI
  state, and never written to browser storage or logs.
- Wrong and reused cancellation codes do not restore inventory.
- JSON request logs include method, route, status, duration, and timestamp.
  Request-ID correlation is a known remaining improvement.

## Verification evidence

Commands re-run locally on 2026-12-09:

- `npm run typecheck` — PASS
- `npm run build` — PASS; minified client bundle 225.6 KB
- `npm run test:unit` — PASS, 1 file and 16/16 tests
- `npm run test:ui` — PASS, 2 files and 18/18 tests

Deployment verification on 2026-12-09:

- Worker deployment — PASS
- Production page — HTTP 200
- Production stylesheet — HTTP 200
- Deployed stylesheet exactly matched the local release stylesheet

## Compatibility

- Existing reservations without an explicit quantity are treated as one-seat
  reservations through the migration default.
- The existing GET event response shape remains supported.
- One-seat reservation receipts explicitly include `seatCount: 1`.

## Known limitations

- Responses and logs do not yet include a generated request ID or an
  `X-Request-ID` header.
- The repository has a `v1.0.0` Git tag but no `v1.1.0` tag.

## Related documentation

- `docs/change-request-CHG-001.md`
- `docs/change-request-CHG-002.md`
- `docs/incident-report.md`
- `docs/security-review.md`
- `docs/refactoring-report.md`
- `docs/rollback-plan.md`
