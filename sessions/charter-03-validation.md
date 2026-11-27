# Charter 03: Input Validation, Boundary Conditions & State Integrity
- **Date:** 2026-11-27
- **Time Box:** 45 mins
- **Environment:** Web (Desktop / Responsive Viewport, Chrome + DevTools)
- **Accounts Used:** ChangeMaker / NGO (Approved), Tech Volunteer

---

## My Mission
Explore how Techmo handles empty/whitespace inputs, boundary lengths, special characters, search/filter combinations, and out-of-sequence actions across authenticated ChangeMaker and Tech Volunteer workflows—and verify state persistence across Account, Impact, and Equipment Request flows.

---

## Charter Checklist
- [x] **Authenticated Form & Field Validation:** Test required-field validation, character counters, and XSS/HTML special character payloads (`<script>alert(1)</script>`) across the ChangeMaker equipment request form and Account profile fields[cite: 7, 9].
- [x] **ChangeMaker Equipment Request Flow:** Inspect `+ New project` → equipment request path for required-field validation, step navigation, auto-draft behavior, and post-submission review tracking[cite: 7, 8].
- [x] **Volunteer Discovery, Search & Filtering:** Test `/projects` search queries (no matches, special characters, edge cases) and combined **Filters** to verify result counts and reset behavior.
- [x] **Account, Profile & Impact Views:** Inspect **Account** and **Impact** tabs across both roles; verify profile edits persist after refresh and test minimum selection validation on Volunteer Causes and Skills[cite: 5, 9].
- [x] **Route & Error Handling:** Verify direct navigation to non-existent/tampered project URLs returns a proper `404` response rather than an unhandled server error.

---

## Session Notes

### What Worked
- **ChangeMaker Equipment Request Validation & Tracking:** Unlike the silent empty-field failure on the Guest Donor equipment form (`#2`), the authenticated ChangeMaker equipment form enforces required fields (`What will you use it for? *`), displays a live `2000 characters left` counter, and surfaces an explicit validation banner (**`Please answer the questions marked *.`**) when submitted blank[cite: 7]. Submitting routes cleanly to **`REVIEW — Your equipment request`** with a 5-stage fulfillment tracker (`1 Sent to Techmo` → `5 Delivered`)[cite: 8].
- **Volunteer Catalog Search & Filtering:** Search queries and multi-filter combinations on `/projects` handle edge cases cleanly with accurate result counts and zero console/network errors.
- **XSS Output Escaping on Profile Fields:** Entering `<script>alert(1)</script>` into the ChangeMaker first name field (`Account → Your details`) safely escapes the payload as literal text (`<script>alert(1)</script> Doe`, avatar initials `<D`) without executing JavaScript.
- **Graceful `404` on Invalid Project URLs:** Navigating directly to non-existent project IDs returns a clean `404` page instead of a blank screen or `500` error.

### Bugs & Weird Behavior (Steps, Role & DevTools Clues)
- **[P2] Volunteer Causes and Skills can both be deselected to `0` and saved:** Via **Impact → Edit** or **Account**, an onboarded Tech Volunteer can deselect every Cause and every Skill down to `0` and save without any minimum-selection validation error, stripping all matching criteria (`Matches you`) from their profile[cite: 5].
- **[P3] Equipment selection immediately creates an empty draft with no back-to-catalog path (shared pattern with `#7`):** Selecting an equipment item in the ChangeMaker request flow auto-persists an empty draft immediately; navigating back exits to `/dashboard/projects` with a leftover draft rather than returning to the catalog.

### My UI/UX Notes & Questions for the Founder
- **Optional radio-button cards cannot be deselected:** On the ChangeMaker equipment request form, *"How do you manage without it today? (optional)"* renders radio-button cards with no way to clear a selection once clicked[cite: 7].
- **Display name character restrictions & post-approval edits:** While `<script>alert(1)</script>` is safely escaped against XSS, allowing raw `<` and `>` characters in post-review ChangeMaker display names (which are shown directly to volunteers under *"Reviewed by the Techmo team and shown to volunteers"*) lets users display code-like strings and malformed initials (`<D`) without re-review[cite: 9].

---

## GitHub Issues Opened
- [x] `#12` — `[P2] Volunteer profile validation: Causes and skills can both be deselected to 0 and saved`
- *(Updated `#7` with reproduction notes confirming the auto-draft-on-selection behavior also occurs in the ChangeMaker Equipment Request catalog.)*

---

## Post-Session Debrief
- **Top 3 issues / findings:**
  1. Tech Volunteers can deselect all Causes and Skills down to `0` and save, removing all project-matching criteria (`#12`, P2).
  2. Auto-draft-on-selection behavior (`#7`, P3) confirmed across both Software templates and Equipment request items when navigating backward.
  3. Security & error-handling guardrails verified: XSS payloads in profile names are safely HTML-escaped[cite: 9], authenticated equipment forms enforce explicit required-field validation[cite: 7], and invalid project IDs return clean `404` responses.
- **Biggest unknown / blocker:** None—all core ChangeMaker, Tech Volunteer, and Guest Donor workflows have been tested end-to-end across desktop flows.
- **Next charter idea:** Charter 04 — Responsive / Mobile Viewport, Accessibility & Network Resilience (`charter-04-responsive-a11y.md`): test critical ChangeMaker and Tech Volunteer flows on mobile/tablet breakpoints, keyboard-only navigation, and throttled/offline network states.
