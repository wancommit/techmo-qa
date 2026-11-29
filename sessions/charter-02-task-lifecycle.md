# Charter 02: Project Requests, Discovery, Claiming & Submission

- **Date:** 2026-11-24
- **Time Box:** 90 minutes (across ChangeMaker, Volunteer, and approval checkpoints)
- **Environment:** Web (Desktop & responsive viewport, Chrome with browser developer tools)
- **Accounts Used:** ChangeMaker / NGO (Approved), Tech Volunteer

---

## My Mission
Explore the core Techmo workflow: creating and checking a project request as a **ChangeMaker**, and finding, opening, applying for, working on, and approving live tasks across **Tech Volunteer** and **ChangeMaker** accounts.

---

## Charter Checklist
- [x] **ChangeMaker Project Builder:** Check required fields, character limits, blank-form error messages, cause and skill tag selection, timeline and deadline inputs, and saving or editing a draft project.
- [x] **Volunteer Task Feed:** Review live projects, match labels (`Matches you`), and project detail pages *(deeper search and filter checks moved to Charter 03)*.
- [x] **Task Application & Delivery Flow:** Check how Tech Volunteers apply, block duplicate applications, complete admin-guided matching, confirm handover, submit milestones, get ChangeMaker approval, and see Volunteer Impact updates.
- [x] **Network & Error Handling:** Watch browser network requests during project saving, applying, handover, and milestone submission to catch failed requests or missing loading states.

---

## Session Notes

### What Worked
- **ChangeMaker Home & Drafts:** The approval status banner and **+ New project** button show clearly on the Home dashboard after sign-in, and saved drafts stay in the projects list with progress details (`5 questions left to answer`) plus **Continue** and delete options.
- **Website Field Flexibility:** The website field accepts plain domain names without requiring `https://` (for example, `testwebsite.com`).
- **Brief Submission Flow:** Submitting a finished project moves it smoothly from draft to Techmo review (*"Techmo is reviewing your brief"*) and changes the main button to **View brief**.
- **Duplicate-Application Guardrail:** Submitting a volunteer application right away replaces the side action panel with a steady status card (*"Your application is with Techmo"*, exact application date, and a 3-step assignment tracker), stopping duplicate applications without relying on a brief pop-up message.
- **Guided Matching & Handover:** After Techmo reviews the brief and assigns the volunteer, both sides stay aligned through handover—including a clear *"Nothing to hand over"* state when no files or logins are needed—and move into active work (*"Waiting for the volunteer to start"* for the ChangeMaker until the volunteer confirms handover).
- **Milestone Sync & Final Approval:** Submitted milestones appear right away for both roles (*"Submitted ... by you"* for the volunteer and *"Submitted ... by your volunteer"* for the ChangeMaker) with review status labels. Once Techmo approves all milestones, the ChangeMaker gets a **"Ready for your sign-off"** prompt (alongside a *"Something isn't right"* option), and confirming completion marks the project finished while updating **Hours contributed** (`12`), **Projects completed** (`1`), and **ChangeMakers supported** (`1`) on the volunteer **Impact** tab.

### Bugs & Weird Behavior (Steps, Role & Context)
- **[P2] Pre-approval draft disappears after ChangeMaker approval (ChangeMaker):** Signed in after ChangeMaker approval and opened the Projects view; a draft started before approval was gone and could not be found on the dashboard *(only affected pre-approval drafts; drafts started after approval stayed saved)*.
- **[P2] Dependent milestones can be submitted early (Tech Volunteer):** On a project with sequential steps (*Test Milestone 2 — after Test Milestone 1*, *Test Milestone 3 — after Test Milestone 2*), the volunteer view allowed submitting all 4 milestones at once while Milestone 1 was still awaiting Techmo review, skipping the step-by-step review order.
- **[P3] Confirmation pop-ups sit pinned to the top-left corner (ChangeMaker & Tech Volunteer):** Opening confirmation dialogs across both roles—**Delete this project?** (ChangeMaker), **Start the project?** (Tech Volunteer), and **Sign off the finished work?** (ChangeMaker)—placed the box flush against the top-left edge of the screen, overlapping the menu and clipping the top header instead of centering.
- **[P3] Picking a template saves an empty draft with no easy way back (ChangeMaker):** Selecting a template in the project builder immediately saved an empty draft; going back returned to the main projects list, forcing extra steps to delete the draft just to compare or switch templates.
- **[P3] Delete icon stays visible on submitted briefs (ChangeMaker):** Projects awaiting Techmo review still showed an active trash icon next to **View brief**—worth confirming whether ChangeMakers should be able to delete a brief while it is under review.
- **[P3] Duplicate checkbox option with linked selection state (Tech Volunteer):** On the project application checklist, the *"Someone to make decisions and give feedback"* option appeared twice and checked or unchecked both boxes together when clicked (`#9`).

### UI/UX Notes
- **Post-Approval Guidance & Dashboard Layout:** After approval, the Home dashboard includes a **+ New project** button, but first-time approved ChangeMakers have no quick guide to how review and matching work, while prominent right-column space holds static profile details (*"Causes you work on"*).
- **Project Type Selection Clarity:** The option cards (*"Something built for us"* vs. *"Equipment for our work"*) feel uneven and broad, the `SOFTWARE` label clashes with including *"training"* in the description, and the examples read like raw system labels (*"website, website minor update, website set-up..."*).
- **Template Catalog Layout:** Showing 23 or more large photo cards stacked across 5 sections creates heavy scrolling and visual clutter; category filters, search, or more compact cards would make comparing templates much easier.
- **Wording for Individual ChangeMakers:** Form choices default to plural group wording (*"Yes, we have them"*, *"We have some of them"*, *"Something built for us"*) even when a ChangeMaker signs up as an individual, which clashes with singular prompts like *"Do you have the logins..."*.

---

## GitHub Issues Opened
- [x] `#5` — `[P2] Project draft created before ChangeMaker approval disappears after approval`
- [x] `#6` — `[P3] ChangeMaker dashboard: Missing post-approval workflow guide and prominent static "Causes you work on" card`
- [x] `#7` — `[P3] Project builder: Picking a template immediately saves an empty draft with no easy way back to browse templates`
- [x] `#8` — `[P3] Delete project confirmation pop-up sits pinned to the top-left corner instead of centered`
- [x] `#9` — `[P3] Tech Volunteer application checklist: Duplicate "Someone to make decisions and give feedback" option appears twice and shares selection state`
- [x] `#10` — `[P3] Tech Volunteer project workspace: "Start the project?" confirmation pop-up sits pinned to the top-left corner instead of centered`
- [x] `#11` — `[P2] Tech Volunteer milestone submission: Dependent milestones can be submitted before earlier milestones are approved`

---

## Post-Session Debrief
- **Top 3 issues found:**
  1. Project drafts started before ChangeMaker approval disappearing once the account is approved (`#5`, P2).
  2. Later dependent milestones allowing submission at the same time before earlier milestones are reviewed and approved (`#11`, P2).
  3. Shared confirmation pop-up layout placing dialogs flush against the top-left corner across Delete Project (`#8`), Start Project (`#10`), and Sign Off Project (`P3`).
- **Biggest unknown / blocker:** Resolved—Techmo admin reviewed and approved the test brief and all 4 milestones, allowing full end-to-end testing through final ChangeMaker sign-off and Volunteer Impact updates.
- **Next focus area:** **Charter 03 — Input Checks, Edge Cases & Saved State (`charter-03-validation.md`):** Test blank or extra-space inputs, text length limits, special characters, volunteer project search and filters, ChangeMaker equipment request checks, and saved Account and Impact details.
