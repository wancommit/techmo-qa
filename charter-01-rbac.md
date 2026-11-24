# Charter 01: Sign-Up, Sign-In & Role-Based Access Boundaries

- **Date:** 2026-11-23
- **Time Box:** 30–45 minutes
- **Target URL / Env:**
- **Accounts I Used:** Donor (Guest), ChangeMaker / NGO, Tech Volunteer

## My Mission
I am testing how Techmo assigns roles during sign-up/sign-in and whether it properly isolates dashboards and actions between **ChangeMaker / NGO**, and **Tech Volunteer** (and verify that Guest / Donor sessions cannot access protected role routes). My goal is to catch broken routing, cross-role access leaks, or confusing session states.

## Areas I Will Probe
- **Positive:** I will sign up and sign in as each role to verify that my landing dashboard, navigation, and available actions match the role I selected.
- **Negative:** While logged in as one role, I will try accessing another role's URLs/actions directly, triggering unauthorized task or donation actions, and submitting invalid or empty auth fields.
- **Edge Cases:** I will refresh mid-session, use browser Back/Forward after logging out, switch accounts in the same browser, and inspect DevTools (Console & Network) for errors or exposed cross-role data.

## Session Notes
### What Worked
- 

### Bugs & Weird Behavior (Steps, Role & DevTools Clues)
- 

### My UI/UX Notes & Questions for the Founder
- 

## Post-Session Debrief
- **GitHub Issues I Opened:** 
- **My Founder Update:** 
- **What I Will Test Next:**
