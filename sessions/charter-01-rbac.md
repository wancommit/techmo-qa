# Charter 01: Sign-In, Account Routing & Access Boundaries

- **Date:** 2026-11-24
- **Time Box:** 45 minutes
- **Environment:** Web (Desktop & responsive viewport, Chrome with browser developer tools)
- **Accounts Used:** Guest (Donor), ChangeMaker / NGO, Tech Volunteer

---

## My Mission
Explore sign-up, sign-in, onboarding, and account routing between **ChangeMaker / NGO** and **Tech Volunteer** accounts—and confirm that **Guest (Donor)** visitors and cross-role sessions cannot reach pages or actions meant for another role.

---

## Session Notes

### What Worked
- **Account & Page Access Boundaries:** Private project and project-builder views block guests who are not signed in (prompting sign-in or sign-up), and opening the project-builder page while signed in as a **Tech Volunteer** reloads and keeps the user inside the Volunteer view.
- **Guest Donor Experience:** Donors do not need an account to contribute; cash donations open a clear "Coming Soon" email contact option, and guest equipment donations work without signing in.
- **Password & Email Checks:** Sign-up requires at least 8 characters, blocks commonly leaked passwords, and requires email verification before starting onboarding.
- **ChangeMaker Review Gate:** Newly onboarded ChangeMakers enter a *"team is reviewing my details"* pending state, and starting a project request keeps it in draft or pending status until approved.
- **Clean Sign-Out:** Signing out ends the session properly—pressing the browser **Back** button does not bring back signed-in access.

### Bugs & Weird Behavior (Steps, Role & Context)
- **[P2] Multi-Select Mismatch on Equipment Donation (Guest Donor):** The equipment donation form lets visitors select all 5 options at once—including non-physical *"Internet connection"*—while applying single-hardware questions and defaults that produce contradictory submission data.
- **[P2] Silent Empty-Field Validation on Equipment Donation (Guest Donor):** Clicking **Offer this equipment** with blank detail fields moves focus to the empty field without showing a validation message, unlike the Name and Email fields below it.
- **[P2] Mismatched Post-Donation Button (Guest Donor):** After submitting an equipment donation, clicking *"see changemakers I can help"* on the confirmation screen sends Donors to ChangeMaker project listings built around Tech Volunteer tasks rather than equipment or donor next steps.
- **[P3] Equipment Donation UX Polish (Guest Donor):** A static *"Clear your data first"* note appears even for non-storage items like projectors, and an underlined Privacy Policy link sits right below the main donation button.
- **[P3] Volunteer Onboarding Multi-Select & Cold Landing (Tech Volunteer):** Tech Volunteers can pick all 24 causes and all 27 skills at once with no limit, then land abruptly on the dashboard without a welcome prompt.

### Test & UI Notes
- **Verification Email Branding:** Add Techmo branding to the verification email so sign-up confirmation feels cohesive.

---

## GitHub Issues Opened
- `#1` — `[P2] Equipment donation form allows selecting multiple incompatible items alongside single-item questions`
- `#2` — `[P2] Blank equipment fields fail without showing an error message on submit`
- `#3` — `[P2] Post-donation button ("see changemakers I can help") sends guest Donors to ChangeMaker projects built for Tech Volunteers`
- `#4` — `[P3] Equipment donation layout: Fixed "Clear your data first" note shown for non-storage items and an underlined Privacy Policy link below the donation button`
---

## Post-Session Debrief
- **Top 3 issues found:**
  1. Selecting multiple incompatible items on guest equipment donations (`#1`, P2).
  2. Missing error message when submitting blank equipment detail fields (`#2`, P2).
  3. Confirmation button after equipment donation sending guest Donors to ChangeMaker projects built for Tech Volunteers (`#3`, P2).
- **Biggest unknown / blocker:** New ChangeMaker accounts need manual approval before drafted projects can go live—confirm with the founder whether test ChangeMaker approval can be enabled so live publishing can be tested end to end.
- **Next focus area:** **Charter 02 — Project Requests, Discovery & Task Claiming:** Check the ChangeMaker project request form and validation closely, and test browsing, filtering, and claiming tasks from the Tech Volunteer dashboard.
