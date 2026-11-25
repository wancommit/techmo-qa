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
- [ ] **ChangeMaker Project Builder (`/dashboard/projects/builder/`):** Test required fields, character limits, blank-submit validation, cause/skill tag selection, timeline/deadline inputs, and saving/editing a draft project.
- [ ] **Volunteer Task Feed (`/dashboard/projects/`):** Inspect existing live projects—test search, cause/skill filters, empty filter states, and project detail pages.
- [ ] **Task Claim / Application Flow:** Check what happens when a Tech Volunteer clicks to claim/apply for a project (confirmation state, duplicate-claim prevention, status change on Volunteer dashboard).
- [ ] **Network & Error Handling:** Keep DevTools Network tab open during builder save and volunteer claim actions to catch any `4xx`/`5xx` API errors or missing loading states.

---

## Session Notes

### What Worked
- ChangeMaker approval status is visible on the dashboard upon signing in.

### Bugs & Weird Behavior (Steps, Role & DevTools Clues)
- **[BUG-05] Pre-approval project draft disappears after ChangeMaker approval (High):** Signed in after ChangeMaker approval and navigated to Projects; the project draft created prior to approval is missing and cannot be found anywhere on the dashboard.

### My UI/UX Notes & Questions for the Founder
- **Post-approval onboarding dead-end:** Signing in after ChangeMaker approval displays the approval status on the dashboard, but there is no onboarding guidance, checklist, or primary CTA showing newly approved users where to go or how to start their first project listing.
- **Project type selection UX:** Card titles ("Something built for us" vs. "Equipment for our work") are inconsistent and vague, the SOFTWARE pill contradicts including "training" in the description, and the example text reads like unformatted tag slugs ("website, website minor update, website set-up...").
- **Project template catalog layout:** Displaying 23+ large stock-photo cards across 5 stacked categories creates excessive vertical scrolling and visual clutter. Adding category filter tabs/pills, a search bar, or compact icon-based cards would make scanning and comparing templates much faster.
- **Persona / copy mismatch for Individual ChangeMakers:** Form copy defaults to organizational plural pronouns ("Yes, we have them", "We have some of them") even when the account was registered as an Individual ChangeMaker

---

## GitHub Issues Opened
- [ ] `#5` — Pre-approval project draft disappears after ChangeMaker approval
- [ ] `#6` — Missing post-approval onboarding guidance / CTA for newly approved ChangeMakers

---

## Post-Session Debrief
- **Top 3 issues found:**
  1. 
  2. 
  3. 
- **Biggest unknown / blocker:**
- **Next charter idea:**
