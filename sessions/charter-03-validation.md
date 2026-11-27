# Charter 03: Input Validation, Boundary Conditions & State Integrity
- **Date:** 2026-11-27
- **Time Box:** 45 mins
- **Environment:** Web (Desktop / Responsive Viewport, Chrome + DevTools)
- **Accounts Used:** ChangeMaker / NGO (Approved), Tech Volunteer

## My Mission
Explore how Techmo handles empty/whitespace inputs, boundary lengths, special characters, search/filter combinations, and out-of-sequence actions across authenticated ChangeMaker and Tech Volunteer workflows—and verify state persistence across Account, Impact, and Equipment Request flows.

## Test Plan / Areas to Probe
- **Authenticated Form & Field Validation:** Test blank/whitespace-only inputs (`"   "`), extreme-length strings (1,000+ chars), emojis, and HTML/SQL special characters (`<script>alert(1)</script>`, `' OR 1=1`) across the ChangeMaker project builder, milestone submission inputs, and profile settings.
- **ChangeMaker Equipment Request Flow:** Inspect `+ New project` → equipment request path (distinct from the Guest Donor flow tested in Charter 01) for required-field validation, boundary quantities (`0`, `-1`, `99999`), and step navigation.
- **Volunteer Discovery, Search & Filtering:** Test `/projects` search queries (no matches, special characters, leading/trailing spaces) and combined **Filters** to verify result counts and reset behavior.
- **Account, Profile & Impact Views:** Inspect **Account** and **Impact** tabs across both roles; verify profile edits persist after hard refresh and check zero-state rendering before project closeout.
- **Session & Navigation Resilience:** Test browser **Back / Forward** navigation, hard refreshes mid-form, and direct access to invalid/tampered project IDs.

## Session Notes

### What Worked
- *(To be logged during execution)*

### Bugs & Weird Behavior (Steps, Role & DevTools Clues)
- *(To be logged during execution)*

### My UI/UX Notes & Questions for the Founder
- *(To be logged during execution)*

## GitHub Issues Opened
- *(To be linked once issues are filed)*

## Post-Session Debrief
- **Top 3 issues found:**
  1. *(Pending)*
  2. *(Pending)*
  3. *(Pending)*
- **Biggest unknown / blocker:** Active test project (`Website update for John Doe`) has all 4 milestones submitted (`WITH TECHMO FOR REVIEW`)—awaiting Techmo admin approval to verify final project closeout and whether Volunteer **Impact** metrics increment.
- **Next charter idea:** Charter 04 — Responsive / Mobile Viewport, Accessibility & Network/Error Resilience (testing key ChangeMaker and Volunteer flows on mobile breakpoints, keyboard navigation, and throttled/offline states).
