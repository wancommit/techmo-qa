# Charter 02: Core Task Lifecycle (Create, Discover, Claim & Submit)

- **Date:** 2026-11-24
- **Time Box:** 45 mins
- **Environment:** Web (Desktop / Responsive Viewport, Chrome + DevTools)
- **Accounts Used:** ChangeMaker / NGO, Tech Volunteer

---

## My Mission
Explore the core Techmo value loop: building and validating a project request as a **ChangeMaker**, and discovering, filtering, viewing, and claiming/applying to live tasks as a **Tech Volunteer**.

---

## Charter Checklist
- [x] **ChangeMaker Project Builder (`/dashboard/projects/builder/`):** Test required fields, character limits, blank-submit validation, cause/skill tag selection, timeline/deadline inputs, and saving/editing a draft project.
- [ ] **Volunteer Task Feed (`/dashboard/projects/`):** Inspect existing live projects—test search, cause/skill filters, empty filter states, and project detail pages.
- [ ] **Task Claim / Application Flow:** Check what happens when a Tech Volunteer clicks to claim/apply for a project (confirmation state, duplicate-claim prevention, status change on Volunteer dashboard).
- [ ] **Network & Error Handling:** Keep DevTools Network tab open during builder save and volunteer claim actions to catch any `4xx`/`5xx` API errors or missing loading states.

---

## Session Notes

### What Worked
- ChangeMaker approval status banner and `+ New project` CTA display clearly on the Home dashboard upon signing in.
- Post-approval project drafts persist cleanly in `/dashboard/projects` with progress status (`5 questions left to answer`) and `Continue` / delete actions.
- Website address field accepts root domains without requiring `https://` (e.g., `testwebsite.com`).
- End-to-end project submission transitions the listing cleanly from `DRAFT` to `WITH TECHMO` (*"Techmo is reviewing your brief"*) and switches the primary action to `View brief`.

### Bugs & Weird Behavior (Steps, Role & DevTools Clues)
- **[P2] Pre-approval project draft disappears after ChangeMaker approval:** Signed in after ChangeMaker approval and navigated to Projects; the project draft created prior to approval is missing and cannot be found anywhere on the dashboard. *(Isolated to pre-approval drafts; post-approval drafts persist normally.)*
- **[P3] Delete project confirmation modal renders pinned to top-left corner:** Clicking the trash icon on the right side of a project row opens the *"Delete this project?"* modal flush at `top: 0, left: 0`, overlapping the left sidebar instead of centering on screen.
- **[P3] Selecting a template immediately creates an empty draft with no back-to-catalog path:** Clicking a template in `/dashboard/projects/builder/?track=BUILD` auto-persists an empty draft; navigating back exits to `/dashboard/projects`, forcing users to delete the draft just to inspect or switch templates.
- **Submitted brief retains active delete icon:** Projects in `WITH TECHMO` review status still display an active trash icon next to `View brief`—worth verifying whether ChangeMakers are intended to delete briefs mid-review.

### My UI/UX Notes & Questions for the Founder
- **Post-approval onboarding guidance & dashboard real estate:** While the Home dashboard provides a `+ New project` CTA, first-time approved ChangeMakers get no walkthrough of the review/matching workflow, and prominent right-column space is used for static profile metadata (*"Causes you work on"*).
- **Project type selection UX:** Card titles (*"Something built for us"* vs. *"Equipment for our work"*) are inconsistent and vague, the `SOFTWARE` pill contradicts including *"training"* in the description, and the example text reads like unformatted tag slugs (*"website, website minor update, website set-up..."*).
- **Project template catalog layout (`/dashboard/projects/builder/?track=BUILD`):** Displaying 23+ large stock-photo cards across 5 stacked categories creates excessive vertical scrolling and visual clutter. Adding category filter tabs/pills, a search bar, or compact icon-based cards would make scanning and comparing templates much faster.
- **Persona / copy mismatch for Individual ChangeMakers:** Form copy defaults to organizational plural pronouns (*"Yes, we have them"*, *"We have some of them"*, *"Something built for us"*) even when the account was registered as an Individual ChangeMaker, clashing with singular question prompts (*"Do you have the logins..."*).

---

## GitHub Issues Opened
- [x] `#5` — `[P2] Project draft created prior to ChangeMaker approval disappears after approval`
- [ ] `#6` — `[P3] ChangeMaker dashboard UX: No post-approval workflow walkthrough and prominent static "Causes you work on" card`
- [ ] `#7` — `[P3] Delete project confirmation modal renders pinned to top-left corner instead of centered`
- [ ] `#8` — `[P3] Project builder UX: Selecting a template immediately creates an empty draft with no option to return to the template catalog`

---

## Post-Session Debrief
- **Top 3 issues found:**
  1. 
  2. 
  3. 
- **Biggest unknown / blocker:**
- **Next charter idea:**
