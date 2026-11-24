# Test Plan — Techmo

> **Product Overview:** A platform connecting **Donors** (guest cash/equipment contributors), **ChangeMakers / NGOs** (tech tasks), and **Tech Volunteers** (skills & execution).

---

## 1. Context & Test Basis
* **Build Reality:** Early-stage, rapidly built web app with fast UI iteration and informal documentation.
* **Test Basis:** Live UI/flows, API/network behavior, and direct clarifications with the founder.

### User Roles & Access
| Role | Auth Model | Core Permissions & Responsibilities |
| :--- | :--- | :--- |
| **Donor** | Guest / Unauthenticated | Contributes cash or physical/tech equipment without creating an account. |
| **ChangeMaker / NGO** | Authenticated Account | Publishes tech tasks/equipment requests and marks submitted work as completed. |
| **Tech Volunteer** | Authenticated Account | Lists technical skills, accepts tasks, and submits completed work. |

### High-Impact Flows
1. **Auth & Routing:** Sign-up, sign-in, and role isolation between ChangeMaker / NGO and Tech Volunteer accounts.
2. **Donations (Guest):** Cash and equipment contribution flows for unauthenticated Donors.
3. **Volunteering:** Skill listing and volunteer onboarding.
4. **Task Creation:** ChangeMaker / NGO publishing a tech task.
5. **Task Submission:** Tech Volunteer accepting and submitting a task.
6. **Task Approval:** ChangeMaker / NGO marking a task as completed.

---

## 2. Scope & Top Risks

### Scope
* **In-Scope:** Role-based access (RBAC) between ChangeMakers and Volunteers, guest donation flows, task lifecycle states, positive/negative/edge cases, and UI/UX usability feedback.
* **Out-of-Scope:** Deep security/penetration audits, load testing, and minor polish on secondary pages while core flows stabilize.

### Top Risks
* **Role & Ownership Leaks:** Cross-role route access between ChangeMaker and Tech Volunteer accounts, or guests accessing protected routes directly.
* **Financial & Data Integrity:** Failed/duplicate guest donations or corrupted task states on refresh/retry.
* **UX & State Confusion:** Unclear status feedback, broken back-navigation, or layout blockers.

---

## 3. Approach & Tooling
* **Exploratory Charters:** I run 30–45 minute time-boxed sessions probing positive, negative, and edge cases with browser DevTools (Console & Network) open.
* **Design-Informed QA:** I flag visual hierarchy, layout, and interaction friction concisely alongside functional defects.
* **Tooling:**
  * **GitHub Issues:** Where I log defects with repro steps, evidence (screenshots/clips, console logs), and priority/impact context.
  * **Playwright + TypeScript:** Where I will automate critical paths once core flows stabilize—not while early UI is still shifting rapidly.

---

## 4. Defect Triage & Priority

| Level | Criteria | Action |
| :--- | :--- | :--- |
| **High (P1)** | Broken role access, failed donations, broken core task flows, or data loss | Fix immediately before moving forward or launching |
| **Medium (P2)** | Edge-case/negative failures, confusing redirects, or friction with a workaround | Queue for prompt fix in active iteration |
| **Low (P3)** | Minor visual/spacing polish or low-impact UI quirks | Log for cleanup when convenient |

---

## 5. Communication & Release Readiness
* **Reporting:** After testing sessions, I give the founder a concise update in plain language covering what I tested, what broke, and the practical impact of leaving open issues unaddressed.
* **Exit Criteria:**
  * Core flows and role boundaries have been tested across positive, negative, and relevant edge cases.
  * All **High (P1)** bugs are resolved (or explicitly accepted as known risks by the founder).
  * **Medium (P2)** and **Low (P3)** bugs are logged in GitHub Issues with clear reproduction steps.
