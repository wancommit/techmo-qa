# Charter 01: Auth, Role Routing & RBAC Boundaries

* **Date:** 2026-11-24
* **Time Box:** 45 mins
* **Environment:** Web (Desktop / Responsive Viewport, Chrome + Incognito & DevTools)
* **Accounts Used:** Guest (Donor), ChangeMaker / NGO, Tech Volunteer

---

## My Mission
Explore sign-up, sign-in, onboarding, and role routing between **ChangeMaker / NGO** and **Tech Volunteer** accounts—and confirm that **Guest (Donor)** users and cross-role sessions cannot access unauthorized routes or actions.

---

## Session Notes

### What Worked
* **RBAC & Route Guard Enforcement:** Both `/dashboard/projects/` and `/dashboard/projects/builder/` block unauthenticated guests (requiring sign-in/sign-up), and navigating to `/dashboard/projects/builder/` while logged in as a **Tech Volunteer** reloads and keeps the user isolated in the Volunteer view.
* **Intentional Guest Donor Model:** Donors do not have sign-up/sign-in accounts; cash donations show a clean "Coming Soon" `mailto:` flow, and guest equipment donations work without authentication.
* **Password Security & Email Verification:** Sign-up enforces an 8-character minimum plus breached-password validation (`HaveIBeenPwned`-style check) and requires email verification before onboarding.
* **ChangeMaker Vetting Gate:** Newly onboarded ChangeMakers enter a *"team is reviewing my details"* pending state; starting a project request holds it in draft/pending status to publish only once approved.
* **Logout Session Termination:** Logging out invalidates the session cleanly—hitting the browser **Back** button does not restore authenticated access.

### Bugs & Weird Behavior (Steps, Role & DevTools Clues)
* **[P2] Multi-Select Mismatch on Equipment Donation:** Guest equipment form lets users select all 5 options at once (including non-physical *"Internet connection"*) while applying single-hardware questions/defaults and submitting contradictory data.
* **[P2] Silent Empty-Field Validation on Equipment Donation:** Clicking **Offer this equipment** with blank detail fields jumps focus to the empty field with no validation message (unlike Name/Email below it).
* **[P2] Mismatched Post-Donation CTA Button:** After submitting an equipment donation, clicking the *"see changemakers I can help"* button on the confirmation screen takes guest Donors to view ChangeMaker-posted projects that are geared toward Tech Volunteer task fulfillment rather than equipment or donor needs.
* **[P3] Equipment Donation UX Polish:** Static *"Clear your data first"* step shown even for non-storage equipment (e.g., projectors), and underlined Privacy Policy text link directly under the primary donation CTA.
* **[P3] Volunteer Onboarding Multi-Select & Cold Landing:** Tech Volunteers can select all 24 causes and all 27 skills simultaneously with no cap, followed by an abrupt dashboard landing with no welcome cue.

### My UI/UX Notes & Questions for the Founder
* **Join Dropdown Copy:** ChangeMaker description leads with *"you need an equipment, or a system a volunteer can build"*—consider leading with publishing tech tasks so equipment requests read as secondary.
* **Pending Review Clarity:** When unverified ChangeMakers edit their causes or save a draft project while awaiting approval, show an explicit *"Draft / Pending Approval"* badge and clarify whether profile edits update the pending review record.
* **Sign-Up & Email Polish:** Show password rules upfront before submit and add Techmo branding to the verification email.

---

## GitHub Issues Opened
* `#1` — `[P2] Equipment donation form allows multi-selecting incompatible items with mismatched hardware questions`
* `#2` — `[P2] Empty equipment fields fail silently without an error message on submit`
* `#3` — `[P2] Post-donation confirmation button ("see changemakers I can help") leads guest Donors to ChangeMaker projects framed for Tech Volunteers`
* `#4` — `[P3] Equipment donation UX: Static "Clear your data first" step for non-storage items and distracting Privacy Policy link under CTA`

---

## Post-Session Debrief
* **Top 3 issues found:**
  1. Multi-select logic flaw on guest equipment donations (`#1`, P2).
  2. Silent validation failure on blank equipment detail fields (`#2`, P2).
  3. Post-donation confirmation button leading guest Donors to ChangeMaker-posted projects framed for Tech Volunteers (`#3`, P2).
* **Biggest unknown / blocker:** Newly created ChangeMaker accounts require manual admin approval before drafted projects can be published live—need to check with the founder whether test ChangeMaker approval can be triggered so we can test live publishing end-to-end.
* **Next charter idea:** **Charter 02 — Core Task Lifecycle:** Inspect the ChangeMaker project builder form/validation in detail, and explore live project discovery, filtering, and task claiming from the Tech Volunteer dashboard.
