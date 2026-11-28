# Techmo QA

[![Playwright Regression Suite](https://github.com/wancommit/techmo-qa/actions/workflows/playwright.yml/badge.svg)](https://github.com/wancommit/techmo-qa/actions/workflows/playwright.yml)

Quality assurance workspace for **Techmo**, covering risk-based exploratory testing charters (SBTM), defect triage, UX observations, and automated regression checks (Playwright + TypeScript).

---

## Executive Summary

Across three structured exploratory testing charters covering **Guest Donor**, **ChangeMaker / NGO**, and **Tech Volunteer** workflows, **13 reproducible defects** were identified, triaged by severity/priority, and logged in GitHub Issues.

| Priority | Count | Key Areas Impacted |
| :--- | :---: | :--- |
| **P2 (Medium / Functional)** | 7 | Pre-approval draft data loss (`#5`), dependent milestone submission bypass (`#11`), guest equipment multi-select/validation (`#1`, `#2`), post-donation routing (`#3`), unbounded volunteer matching selections (`#12`, `#13`) |
| **P3 (Low / UI & UX)** | 6 | Shared confirmation modal positioning pinned at `(0, 0)` (`#8`, `#10`), auto-persisted empty drafts on template/equipment selection (`#7`), duplicate application checkbox state (`#9`), dashboard/donation UX polish (`#4`, `#6`) |

---

## Exploratory Testing Charters

| Charter | Focus Area | Roles Covered | Status | Issues Logged |
| :--- | :--- | :--- | :---: | :--- |
| [`sessions/charter-01-rbac.md`](sessions/charter-01-rbac.md) | Authentication, Role Routing, RBAC Boundaries & Guest Donor Flows | Guest (Donor), ChangeMaker, Tech Volunteer | Complete | `#1` – `#4` |
| [`sessions/charter-02-lifecycle.md`](sessions/charter-02-lifecycle.md) | End-to-End Task Lifecycle: Brief Creation, Matching, Handover, Milestones & Sign-Off | ChangeMaker, Tech Volunteer | Complete | `#5` – `#11` |
| [`sessions/charter-03-validation.md`](sessions/charter-03-validation.md) | Input Validation, Boundary Conditions, Search/Filters & State Integrity | ChangeMaker, Tech Volunteer | Complete | `#12` – `#13` |

---

## Key Verified Guardrails & Highlights
- **End-to-End Value Loop Verified:** Full project lifecycle confirmed from ChangeMaker brief submission through Techmo admin approval, volunteer matching, handover, milestone approval, ChangeMaker sign-off, and automated Volunteer **Impact** metric updates (hours contributed, projects completed, ChangeMakers supported).
- **Security & Route Protection:** Unauthenticated route guards, cross-role isolation, logout session invalidation, `404` handling on invalid project IDs, and HTML/XSS output escaping on profile fields verified.
- **Root-Cause Deduplication:** Shared UI defects (such as confirmation modals rendering at `top: 0, left: 0` across Delete, Start Project, and Sign-Off dialogs, and auto-draft creation across both Software and Equipment catalogs) were consolidated with cross-reproduction notes rather than filed as duplicate tickets.

---

## Repository Structure
- `test-plan.md` — Living test plan: scope, user personas, risk matrix, severity/priority triage rules, and release readiness criteria.
- `sessions/` — Time-boxed Session-Based Test Management (SBTM) charters, execution logs, UI/UX notes, and post-session debriefs.
- `issues` *(GitHub Issues tab)* — Structured bug reports (`#1`–`#13`) with reproduction steps, expected vs. actual behavior, and suggested fixes.
- `tests/` — Automated Playwright + TypeScript smoke and regression suite targeting core RBAC, lifecycle, and validation paths (`test.fixme` tracking open defects).
