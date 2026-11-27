# Charter 03 — Input Validation, Boundary Conditions & Access Integrity

## Charter Metadata
- **Project:** Techmo (Web Application)
- **Roles Tested:** ChangeMaker, Tech Volunteer
- **Environment:** Web (Desktop, Chrome)
- **Focus Area:** Negative testing, field validation, boundary inputs, cross-role URL authorization, and state persistence
- **Status:** In Progress

---

## Objective
Evaluate how Techmo handles malformed, empty, extreme-length, or out-of-sequence inputs across forms, discovery filters, account settings, and equipment workflows—and verify that role-based route protections prevent unauthorized cross-role access.

---

## Test Scope & Scenarios

### 1. Cross-Role Authorization & Direct URL Access
- [ ] Copy ChangeMaker-restricted routes (e.g., `/dashboard/projects/builder/?track=BUILD`, project handover/brief URLs) and open them in an active **Tech Volunteer** session.
- [ ] Copy Tech Volunteer-restricted routes (e.g., `/impact`, volunteer handover/workspace URLs) and open them in an active **ChangeMaker** session.
- [ ] Test direct navigation to non-existent or tampered project IDs (e.g., `/projects/invalid-id-999`).
- [ ] Verify browser **Back / Forward** navigation and hard refreshes (`Cmd+R`) mid-form or mid-modal.

### 2. Form & Input Validation (Project Builder, Milestones & Profile)
- [ ] **Whitespace-only submissions:** Enter `"     "` into required text fields (Project Title, Project Brief, Milestone Submission, Profile Bio) and verify whether client/server validation rejects blank strings.
- [ ] **Boundary lengths:** Paste 1,000+ character strings into titles, descriptions, and milestone notes to check for database truncation, `500` errors, or UI card overflow.
- [ ] **Special characters & XSS sanitization:** Submit strings containing HTML tags (`<script>alert('xss')</script>`, `<b>bold</b>`), SQL characters (`' OR '1'='1`), and emojis to confirm safe escaping.
- [ ] **URL & link validation:** Test malformed URLs (`htp://bad-link`, `javascript:alert(1)`, plain text) in any portfolio, website, or deliverable link fields.

### 3. Volunteer Discovery, Search & Filtering
- [ ] Search the Volunteer `/projects` catalog with non-matching keywords, special characters (`%`, `_`, `<>`), and leading/trailing spaces.
- [ ] Apply single and combined **Filters** (skill, category, cause) and verify result counts (`X of Y projects`) update accurately.
- [ ] Clear filters and confirm the full catalog restores cleanly without stale state.

### 4. Equipment Donation Flow (ChangeMaker)
- [ ] Navigate through `+ New project` → **Donate Equipment** and test required-field validation on every step.
- [ ] Test boundary values for equipment quantity (`0`, `-1`, `99999`, non-numeric characters).
- [ ] Navigate backward and forward between steps to ensure entered form state is preserved without creating orphaned drafts.

### 5. Account, Profile & Impact Views
- [ ] Inspect **Account** settings across both ChangeMaker and Volunteer accounts; edit profile fields, save, and hard-refresh to verify persistence.
- [ ] Inspect the Volunteer **Impact** view in its pre-completion state (`0` approved projects) to verify empty-state accuracy and layout integrity.
- [ ] Inspect **Home** dashboards across both roles to confirm status parity with the **Projects** views.

---

## Session Execution Log

| ID | Test Area | Scenario Executed | Result | Issue Logged |
| :--- | :--- | :--- | :--- | :--- |
| C3-01 | Cross-Role Access | Direct URL access between ChangeMaker & Volunteer routes | Pending | — |
| C3-02 | Form Validation | Whitespace, boundary length, and special character inputs | Pending | — |
| C3-03 | Discovery & Filters | Search edge cases and filter combinations on `/projects` | Pending | — |
| C3-04 | Equipment Donation | Validation and step persistence in Donate Equipment flow | Pending | — |
| C3-05 | Account & Impact | Profile persistence and zero-state rendering on Account/Impact | Pending | — |

---

## Summary & Observations
*(To be updated upon completion of Charter 03 testing.)*
