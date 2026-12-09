# Project Proposal (student fills in)

- Student / GitHub URL / verified project path:
- User problem and value:
- v1.0 accepted journey (actual local evidence):
- v1.1 CHG-001 group-reservation rationale:
- Individual engineering improvement (20 points):
- Acceptance criteria and test plan:
- Risks, mitigations, approval needed:
- Reviewer and date:

# Global Event Ticket Reservation System
## Software Engineering Capstone Proposal
### 1. Product Vision
Build a reliable full-stack event ticket
reservation application.
### 2. Target Users
- Event customers
- Event administrators
### 3. Version 1.0
- Browse events
- Search by title
- Reserve one seat
- View reservation confirmation
- Cancel a reservation
### 4. Version 1.1
- Reserve 1–5 seats
- Update the React UI
- Update Worker validation
- Apply a backward-compatible D1 migration
- Preserve existing reservations
### 5. Individual Engineering Improvement
Announcement banner with explicit states and accessibility (CHG-002).
Today a failed /api/config request is silently ignored and looks identical to "no announcement", the banner has no semantic structure, and it has no tests. The improvement adds separate loading, announcement, default and unavailable states, a labelled region with a live status text, and tests for each state. Selected: 2026-12-09. 
### 6. Testing Strategy
- Unit testing
- React UI testing
- API integration testing
- Regression testing
- Security testing
- Local browser acceptance testing
### 7. Main Risks
- Inventory inconsistency
- Invalid inputs
- Exposed secrets
- Failed CI/CD
- Schema compatibility
### 8. Development Environment
- React + TypeScript
- Cloudflare Workers
- D1 and KV
- GitHub Actions
- OpenClaw main agent
- Spec Kit
- Obsidian project Wiki
### 9. Repository
[Actual GitHub URL]
### 10. OpenClaw Project Path
[Actual local path]