# Techmo QA

[![Playwright Regression Suite](https://github.com/wancommit/techmo-qa/actions/workflows/playwright.yml/badge.svg)](https://github.com/wancommit/techmo-qa/actions/workflows/playwright.yml)

Techmo QA workspace with exploratory test charters, bug tracking, UX notes, and Playwright + TypeScript regression tests.

---

## Overview

I found and logged **12 reproducible defects** across three exploratory testing charters covering **Guest Donor**, **ChangeMaker / NGO**, and **Tech Volunteer** flows, ranked by impact and urgency.

| Priority | Count | Impacted Areas |
| :--- | :---: | :--- |
| **P2 (Medium / Functional)** | 6 | Selecting a project template immediately saves an empty draft and blocks returning to the template list (`#6`), submitting dependent milestones before earlier ones are approved (`#10`), multi-select equipment categories allowing contradictory data (`#1`), post-donation CTA routing donors to a mixed volunteer task feed (`#3`), missing minimum/maximum limits on volunteer Causes and Skills (`#11`, `#12`) |
| **P3 (Low / UI & UX)** | 6 | Confirmation dialogs pinned to the top-left corner over the sidebar (`#7`, `#9`), blank required equipment fields jumping focus without an error message (`#2`), duplicate requirement checkbox in the volunteer application form (`#8`), newly approved ChangeMaker dashboard onboarding and donation page content polish (`#4`, `#5`) |

---

## Exploratory Testing Charters

| Session | What Was Tested | Roles Covered | Status | Issues Found |
| :--- | :--- | :--- | :---: | :--- |
| [`sessions/charter-01-rbac.md`](sessions/charter-01-rbac.md) | Sign-in, role-based page access, permissions, and Guest Donor flows | Guest (Donor), ChangeMaker, Tech Volunteer | Complete | `#1` – `#4` |
| [`sessions/charter-02-lifecycle.md`](sessions/charter-02-lifecycle.md) | Full task workflow: creating a brief, matching, handover, milestones, and sign-off | ChangeMaker, Tech Volunteer | Complete | `#5` – `#11` |
| [`sessions/charter-03-validation.md`](sessions/charter-03-validation.md) | Form validation, limits/edge cases, search & filters, and data consistency | ChangeMaker, Tech Volunteer | Complete | `#12` – `#13` |

---

## Key Verified Guardrails & Highlights
- **Full Project Lifecycle Verified:** Confirmed the core workflow works from start to finish—from a ChangeMaker submitting a brief and Techmo approving it, through volunteer matching, project handover, milestone approvals, final sign-off, and automatic updates to a volunteer's **Impact** stats (hours contributed, projects completed, and ChangeMakers supported).
- **Access Control & Basic Security:** Verified that logged-out users are blocked from private pages, roles cannot access each other's views, logging out properly ends the session, invalid project links show a clean `404` page, and special characters or HTML tags entered in profile fields are safely escaped rather than executed.
- **Grouped Related Bugs Instead of Filing Duplicates:** When the same underlying UI issue showed up in multiple places—such as confirmation pop-ups appearing in the top-left corner across Delete, Start Project, and Sign-Off dialogs, or going back after selecting a tech solution or equipment request creating a draft and forcing a restart—I grouped them into single tickets with notes on everywhere they occur.

---

## Repository Structure
- `test-plan.md` — Main test plan covering what was tested, user roles, key risk areas, bug priority rules, and launch readiness criteria.
- `sessions/` — Focused testing session guides, test notes, UI/UX observations, and wrap-up summaries.
- `issues` *(GitHub Issues tab)* — Detailed bug reports (`#1`–`#13`) with step-by-step reproduction steps, expected vs. actual behavior, and suggested fixes.
- `tests/` — Automated Playwright + TypeScript checks covering core sign-in, permissions, project workflow, and form validation paths (with `test.fixme` markers tracking open bugs).
