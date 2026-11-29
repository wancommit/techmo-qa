# Charter 03: Input Checks, Edge Cases & Saved Data
- **Date:** 2026-11-27
- **Time Box:** 45 minutes
- **Environment:** Web (Desktop & responsive viewport, Chrome with browser developer tools)
- **Accounts Used:** ChangeMaker / NGO (Approved), Tech Volunteer

---

## My Mission
Check how Techmo handles blank or extra-space entries, text length limits, special characters, search and filter combinations, and out-of-order actions across ChangeMaker and Tech Volunteer workflows—and confirm saved data stays intact across Account, Impact, and Equipment Request steps.

---

## Charter Checklist
- [x] **Form & Field Checks:** Test required fields, character counters, and special characters or code-like text across the ChangeMaker equipment request form and Account profile fields.
- [x] **ChangeMaker Equipment Request Flow:** Check the **+ New project** equipment request path for required-field checks, step navigation, automatic draft saving, and review tracking after submission.
- [x] **Volunteer Search & Filtering:** Test project search queries (no matches, special characters, edge cases) and combined **Filters** to check result counts and clear or reset behavior.
- [x] **Account, Profile & Impact Views:** Check **Account** and **Impact** tabs across both roles; confirm profile edits stay saved after a page refresh and check selection rules on Volunteer Causes and Skills.
- [x] **Missing or Altered Page Links:** Check that opening non-existent or altered project links shows a clear missing-page message instead of a broken page error.

---

## Session Notes

### What Worked
- **ChangeMaker Equipment Form & Status Tracking:** Unlike the silent blank-field issue seen earlier on the guest equipment form, the signed-in ChangeMaker equipment form requires key answers (`What will you use it for? *`), shows a live character counter (`2,000 characters left`), and displays a clear error banner (**`Please answer the questions marked *.`**) when submitted blank. Submitting moves the request cleanly to **`REVIEW — Your equipment request`** with a 5-step progress tracker (`1 Sent to Techmo` through `5 Delivered`).
- **Volunteer Project Search & Filters:** Search boxes and combined filters on the volunteer projects list handle unusual inputs with accurate result counts and no browser console or network errors.
- **Safe Handling of Special Characters in Profile Names:** Entering code-like text (`<script>alert(1)</script>`) into the ChangeMaker first name field (`Account → Your details`) displays it safely as plain text (`<script>alert(1)</script> Doe`, initials `<D`) instead of running code.
- **Clean Missing-Page Message for Bad Links:** Opening links with non-existent project IDs shows a clear missing-page message rather than a blank screen or server error.

### Bugs & Weird Behavior (Steps, Role & Context)
- **[P2] Volunteer can save with no Causes or Skills selected (`#12` — Tech Volunteer):** Through **Impact → Edit** or **Account**, a signed-in volunteer can clear every Cause and every Skill down to none and save without a warning message, removing all matching preferences (`Matches you`) from their profile.
- **[P2] Volunteer can select all Causes and Skills with no limit (`#13` — Tech Volunteer):** Through **Impact → Edit** or **Account**, a signed-in volunteer can pick every available Cause and every Skill at once with no upper limit or prompt, making `Matches you` project recommendations much less tailored on the projects list.
- **[P3] Picking equipment saves an empty draft with no easy way back (ChangeMaker — similar to `#7`):** Choosing an equipment item in the request flow immediately saves an empty draft; going back returns to the main projects list and leaves that draft behind instead of going back to browse equipment choices.

### UI/UX Notes
- **Optional Choice Cards Cannot Be Cleared:** On the ChangeMaker equipment request form, *"How do you manage without it today? (optional)"* uses single-select choice cards with no way to clear a selection once clicked.
- **Public Display Name Characters & Post-Approval Edits:** Even though `<script>alert(1)</script>` does not run code, allowing `<` and `>` characters in approved ChangeMaker display names—which appear directly to volunteers under *"Reviewed by the Techmo team and shown to volunteers"*—lets accounts show code-like text and broken avatar initials (`<D`) without another review.

---

## GitHub Issues Opened
- [x] `#12` — `[P2] Tech Volunteer profile: Causes and skills can both be cleared to none and saved`
- [x] `#13` — `[P2] Tech Volunteer profile: All causes and skills can be selected and saved with no upper limit`
- *(Updated `#7` with steps confirming that picking an equipment item also immediately saves an empty draft in the ChangeMaker equipment request flow.)*

---

## Post-Session Debrief
- **Top 3 issues found:**
  1. Tech Volunteers can clear all Causes and Skills down to none and save (`#12`, P2), weakening personalized project matching.
  2. Tech Volunteers can select every Cause and Skill at once with no upper limit (`#13`, P2), diluting project recommendations.
  3. Picking an equipment item immediately saves an empty draft with no easy way back to browse equipment choices (`#7`, P3).
- **Biggest unknown / blocker:** None—all core ChangeMaker, Tech Volunteer, and Guest Donor workflows have been tested end-to-end across desktop flows.
- **Recommended next steps:** When ready for future testing, check core ChangeMaker and Tech Volunteer tasks on phone and tablet screen sizes, keyboard-only navigation, and slow or unstable connections.
