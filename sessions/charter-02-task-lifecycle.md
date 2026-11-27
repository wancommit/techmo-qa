# Charter 02: Core Task Lifecycle (Create, Discover, Claim & Submit)

- **Date:** 2026-11-24 – 2026-11-24
- **Time Box:** 90 mins (across ChangeMaker, Volunteer & Admin review checkpoints)
- **Environment:** Web (Desktop / Responsive Viewport, Chrome + DevTools)
- **Accounts Used:** ChangeMaker / NGO (Approved), Tech Volunteer

---

## My Mission
Explore the core Techmo value loop: building and validating a project request as a **ChangeMaker**, and discovering, viewing, applying to, executing, and signing off on live tasks across **Tech Volunteer** and **ChangeMaker** accounts.

---

## Charter Checklist
- [x] **ChangeMaker Project Builder (`/dashboard/projects/builder/`):** Test required fields, character limits, blank-submit validation, cause/skill tag selection, timeline/deadline inputs, and saving/editing a draft project.
- [x] **Volunteer Task Feed (`/dashboard/projects/`):** Inspect existing live projects, matching badges (`Matches you`), and project detail pages. *(Deep-dive search/filter boundary testing carried over to Charter 03.)*
- [x] **Task Claim / Application & Execution Flow:** Verify Tech Volunteer application flow, duplicate-apply prevention, admin-mediated matching, Handover confirmation, milestone submission, ChangeMaker sign-off, and Volunteer Impact calculation.
- [x] **Network & Error Handling:** Keep DevTools Network tab open during builder save, application, handover, and milestone submission actions to catch any `4xx`/`5xx` API errors or missing loading states.

---

## Session Notes

### What Worked
- ChangeMaker approval status banner and `+ New project` CTA display clearly on the Home dashboard upon signing in.
- Post-approval project drafts persist cleanly in `/dashboard/projects` with progress status (`5 questions left to answer`) and `Continue` / delete actions.
- Website address field accepts root domains without requiring `https://` (e.g., `testwebsite.com`).
- End-to-end project submission transitions the listing cleanly from `DRAFT` to `WITH TECHMO` (*"Techmo is reviewing your brief"*) and switches the primary action to `View brief`.
- **Duplicate-Apply Guardrail on Volunteer Detail View:** Submitting a volunteer application immediately replaces the right-hand CTA sidebar with a persistent status card (*"Your application is with Techmo"*, exact application date, and 3-step assignment tracker), preventing duplicate applications without relying on a transient toast.
- **Mediated Matching & Handover Flow:** Once Techmo admin approves the brief and assigns the volunteer, both roles sync cleanly through `HANDOVER` (with an explicit *"Nothing to hand over"* state when no assets/logins are required) and `PROJECT IN PROGRESS` (*"Waiting for the volunteer to start"* on ChangeMaker until the volunteer confirms handover).
- **Cross-Role Milestone Sync & Final Sign-Off:** Submitted milestones update immediately across both Volunteer (*"Submitted ... by you"*) and ChangeMaker (*"Submitted ... by your volunteer"*) with `WITH TECHMO FOR REVIEW` badges. Once Techmo approves all milestones, the ChangeMaker receives a **"Ready for your sign-off"** prompt (with a *"Something isn't right"* dispute option), and signing off updates the project to `COMPLETED` while accurately crediting **Hours contributed** (`12`), **Projects completed** (`1`), and **ChangeMakers supported** (`1`) on the Volunteer **Impact** tab.

### Bugs & Weird Behavior (Steps, Role & DevTools Clues)
- **[P2] Pre-approval project draft disappears after ChangeMaker approval:** Signed in after ChangeMaker approval and navigated to Projects; the project draft created prior to approval is missing and cannot be found anywhere on the dashboard. *(Isolated to pre-approval drafts; post-approval drafts persist normally.)*
- **[P2] Dependent milestones can be submitted before prerequisite milestones are approved:** On a project with sequential dependencies (*Test Milestone 2 — after Test Milestone 1*, *Test Milestone 3 — after Test Milestone 2*), the Tech Volunteer workspace allowed submitting all 4 milestones simultaneously while Milestone 1 was still `WITH TECHMO FOR REVIEW`, bypassing the gated milestone review workflow.
- **[P3] Shared confirmation modal component renders pinned to top-left corner (`0, 0`):** Triggering confirmation modals across both roles—**Delete this project?** (ChangeMaker), **Start the project?** (Tech Volunteer), and **Sign off the finished work?** (ChangeMaker)—renders the dialog flush against the top-left edge of the viewport, overlapping the sidebar and clipping the page header instead of centering on screen.
- **[P3] Selecting a template immediately creates an empty draft with no back-to-catalog path:** Clicking a template in `/dashboard/projects/builder/?track=BUILD` auto-persists an empty draft; navigating back exits to `/dashboard/projects`, forcing users to delete the draft just to inspect or switch templates.
- **Submitted brief retains active delete icon:** Projects in `WITH TECHMO` review status still display an active trash icon next to `View brief`—worth verifying whether ChangeMakers are intended to delete briefs mid-review.
- **[P3] Duplicate option with shared selection state on Tech Volunteer application form:** In the Volunteer project application checklist, the *"Someone to make decisions and give feedback"* option renders twice and toggles both checkboxes simultaneously when clicked (`#9`).

### My UI/UX Notes & Questions for the Founder
- **Post-approval onboarding guidance & dashboard real estate:** While the Home dashboard provides a `+ New project` CTA, first-time approved ChangeMakers get no walkthrough of the review/matching workflow, and prominent right-column space is used for static profile metadata (*"Causes you work on"*).
- **Project type selection UX:** Card titles (*"Something built for us"* vs. *"Equipment for our work"*) are inconsistent and vague, the `SOFTWARE` pill contradicts including *"training"* in the description, and the example text reads like unformatted tag slugs (*"website, website minor update, website set-up..."*).
- **Project template catalog layout (`/dashboard/projects/builder/?track=BUILD`):** Displaying 23+ large stock-photo cards across 5 stacked categories creates excessive vertical scrolling and visual clutter. Adding category filter tabs/pills, a search bar, or compact icon-based cards would make scanning and comparing templates much faster.
- **Persona / copy mismatch for Individual ChangeMakers:** Form copy defaults to organizational plural pronouns (*"Yes, we have them"*, *"We have some of them"*, *"Something built for us"*) even when the account was registered as an Individual ChangeMaker, clashing with singular question prompts (*"Do you have the logins..."*).
- **Volunteer application & handover micro-copy polish:**
  - On the post-application sidebar, Steps `1`, `2`, and `3` all use identical solid dark-navy badges even though Steps 1–2 are complete and Step 3 is pending.
  - During pre-handover scoping (*"Techmo is writing the plan"*), the Volunteer `/projects` page groups the project under **In progress** even though work hasn't started yet.
  - On the Volunteer Handover screen, when *"Nothing to hand over — No access or files are needed for this project"* is displayed, the confirmation bar directly below still reads *"Check each login works and the files open, then confirm."*

---

## GitHub Issues Opened
- [x] `#5` — `[P2] Project draft created prior to ChangeMaker approval disappears after approval`
- [x] `#6` — `[P3] ChangeMaker dashboard UX: No post-approval workflow walkthrough and prominent static "Causes you work on" card`
- [x] `#7` — `[P3] Project builder UX: Selecting a template immediately creates an empty draft with no option to return to the template catalog`
- [x] `#8` — `[P3] Delete project confirmation modal renders pinned to top-left corner instead of centered`
- [x] `#9` — `[P3] Tech Volunteer application UI: Duplicate "Someone to make decisions and give feedback" option renders twice and shares selection state`
- [x] `#10` — `[P3] Tech Volunteer project workspace: "Start the project?" confirmation modal renders pinned to top-left corner instead of centered`
- [x] `#11` — `[P2] Tech Volunteer milestone submission: Dependent milestones can be submitted before prerequisite milestones are approved`

---

## Post-Session Debrief
- **Top 3 issues found:**
  1. Pre-approval ChangeMaker project drafts disappearing once the account is approved (`#5`, P2).
  2. Dependent downstream milestones allowing concurrent submission before prerequisite milestones are reviewed/approved (`#11`, P2).
  3. Shared confirmation modal layout bug pinning dialogs to `(0, 0)` across Delete Project (`#8`), Start Project (`#10`), and Sign Off Project (`P3`).
- **Biggest unknown / blocker:** Resolved—Techmo admin reviewed and approved the test brief and all 4 milestones, enabling full end-to-end verification through ChangeMaker final sign-off and Volunteer Impact metrics calculation.
- **Next charter idea:** Charter 03 — Input Validation, Boundary Conditions & State Integrity (`charter-03-validation.md`): test blank/whitespace inputs, boundary lengths, special characters, Volunteer catalog search/filters, ChangeMaker equipment request validation, and Account/Impact persistence.
