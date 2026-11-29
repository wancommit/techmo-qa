# Test Plan — Techmo

> **Overview:** A platform connecting **Donors** (guest cash or tech/equipment contributors), **ChangeMakers / NGOs** (publishing tech requests and equipment needs), and **Tech Volunteers** (sharing technical skills and delivering work).

---

## 1. Context
- **Product Stage:** Early-stage web app moving fast, with frequent UI updates and light formal documentation—so testing relied directly on live user flows and founder clarifications.


### User Roles & Access
| Role | Sign-In Required? | What They Can Do |
| :--- | :--- | :--- |
| **Donor** | No (Guest) | Contributes cash or physical/tech equipment without creating an account. |
| **ChangeMaker / NGO** | Yes (Account Required) | Publishes tech tasks or equipment requests and signs off when work is completed. |
| **Tech Volunteer** | Yes (Account Required) | Lists technical skills, takes on tasks, and submits completed work. |

### High-Impact User Flows
1. **Sign-In & Access Control:** Signing up, logging in, and keeping ChangeMaker / NGO and Tech Volunteer accounts properly separated.
2. **Guest Donations:** Cash and equipment contribution flows for guests without an account.
3. **Volunteer Onboarding:** Setting up a profile and listing technical skills.
4. **Creating a Request:** A ChangeMaker / NGO publishing a tech brief or equipment request.
5. **Accepting & Submitting Work:** A Tech Volunteer taking on a task, handing it over, and submitting milestones.
6. **Final Approval:** A ChangeMaker / NGO reviewing completed work and signing off.

---

## 2. Scope & Top Risks

### Scope
- **In-Scope:** Access control between ChangeMaker and Volunteer accounts, guest donation flows, end-to-end task stages, normal, error, and edge-case inputs, and UI/UX usability feedback.
- **Out-of-Scope:** Deep security/penetration audits, load testing, and minor polish on secondary pages while core flows stabilize.

### Top Risks
- **Account & Privacy Leaks:** ChangeMaker and Tech Volunteer accounts seeing or accessing each other's pages, or guests reaching private pages directly via URL.
- **Donation & Data Integrity:** Failed or duplicate guest donations, or task progress getting stuck or corrupted on page refresh or retry.
- **UX & Navigation Confusion:** Unclear status feedback, broken back-navigation, or layout bugs that block users from finishing a step.

---

## 3. Approach & Tooling
- **Focused Exploratory Sessions:** I run 30–45 minute time-boxed testing sessions probing normal, error, and edge-case scenarios while monitoring browser console errors and network requests.
- **Design-Informed QA:** Alongside functional bugs, I flag visual hierarchy, layout, and interaction friction that could confuse users.
- **Tooling:**
  - **GitHub Issues:** Used to log bugs with clear reproduction steps, screenshots/clips, console logs, and user impact.
  - **Playwright + TypeScript:** Used to automate core sign-in, permissions, and workflow checks once key flows stabilize—avoiding brittle test maintenance while early UI is still shifting rapidly.

---

## 4. Bug Priority Rules

| Priority | What Qualifies | Expected Action |
| :--- | :--- | :--- |
| **P1 (Critical / Blocker)** | Broken account permissions, failed donations, broken core project flows, or lost user data | Fix immediately before moving forward or launching |
| **P2 (Medium / Core Features)** | Unexpected navigation, validation or edge-case errors, or workflow friction that still has a workaround | Fix promptly during the current development cycle |
| **P3 (Low / UI & Polish)** | Minor visual alignment, spacing, or low-impact UI quirks | Clean up when convenient |

---

## 5. Readiness to Ship
- Core user flows and account boundaries tested across normal, error, and edge-case scenarios.
- All **P1 (Critical / Blocker)** bugs resolved or explicitly accepted by the founder.
- **P2 (Medium / Core Features)** and **P3 (Low / UI & Polish)** bugs logged in GitHub Issues with clear steps to reproduce.
