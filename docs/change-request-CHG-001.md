# CHG-001 — Group seat reservations (APPROVED)

Problem: v1.0 accepts exactly one seat. Propose 1–5 seat bookings in React and Worker.
Impacted: client/App.tsx, src/validation.ts, src/services/reservations.ts, migrations/0002, unit/UI/API/regression/concurrency/security tests, CI, rollback.
Acceptance: atomic inventory decrement; restore exact purchased count; legacy rows default `seat_count=1`.
Decision: **APPROVED FOR IMPLEMENTATION AND LOCAL VERIFICATION**.
Approval record: instructor approval confirmed by the project owner on 2026-12-02; external approval reference not provided.
Feature branch: `feature/v1.1-group-reservation`. Production migration and deployment remain NOT authorized.
# CHG-001 — Support Group Reservations
## 1. Current Behavior
Version 1.0 allows customers to reserve only one seat per reservation.
The React frontend uses a fixed seat quantity of 1.
## 2. Requested Behavior
Version 1.1 will allow customers to reserve an integer
quantity from 1 to 5 seats in a single reservation.
## 3. Business Reason
Customers should be able to reserve tickets for small
groups of friends or family members.
## 4. Affected Components
- React frontend: quantity selector, validation,
confirmation, and error messages.
- Worker API: receive and validate `seatCount`.
- Reservation service: decrease inventory by the
requested quantity.
- D1 database: add the `seat_count` column.
- Cancellation service: restore the reserved quantity.
- Testing: unit, UI, integration, regression,
concurrency, and security.
- Release: migration, CI/CD, compatibility, and rollback.
- Documentation and project Wiki.
## 5. Compatibility Requirement
Existing Version 1.0 reservations must remain valid
and be treated as one-seat reservations.
## 6. Risks
- Overselling during concurrent requests.
- Incorrect inventory restoration.
- Breaking existing reservations.
- Browser/API contract mismatch.
- Unsafe database migration or rollback.
## 7. Acceptance Criteria
- Customers can reserve 1–5 seats.
- Invalid quantities are rejected.
- Insufficient inventory produces HTTP 409.
- Cancellation restores the correct number of seats.
- Existing v1.0 reservations remain valid.
- Existing search, administration, and KV
functionality continue working.
## 8. Approval
Status: Approved for implementation and local verification
Reviewer: Instructor approval confirmed by project owner (name/reference not provided)
Approval Date: 2026-12-02
Production migration and deployment require separate explicit approval.
