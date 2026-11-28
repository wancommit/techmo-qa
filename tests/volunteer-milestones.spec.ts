import { test, expect } from '@playwright/test';

test.describe('Tech Volunteer Milestone Gating (#11)', () => {
  // Precondition: Requires an active, handed-over project with at least 2 sequential milestones
  // where Milestone 1 is still pending/unapproved.
  test.fixme(
    'blocks submitting a milestone while earlier dependent milestones are incomplete (#11)',
    async ({ page }) => {
      await page.goto('/');
      await page.getByRole('link', { name: 'Workspace', exact: true }).click();

      // TODO: Select the active project and target the second sequential milestone's submit button
      const milestone2SubmitBtn = page.getByRole('button', { name: /Submit milestone/i }).nth(1);
      await expect(milestone2SubmitBtn).toBeDisabled();
    }
  );
});
