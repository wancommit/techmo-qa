import { test, expect } from '@playwright/test';

test.describe('Tech Volunteer Milestone Gating (#11)', () => {
  // Precondition: Requires an active, handed-over project with at least 2 sequential milestones
  // where Milestone 1 is still pending/unapproved.
  test.fixme('Issue #11: Dependent milestones should be locked until prerequisite milestones are approved', async ({ page }) => {
    await page.goto('https://www.techforchangemakers.org/');
    await page.getByRole('link', { name: 'Workspace', exact: true }).click();

    // TODO: Open active project workspace once a staged in-progress project is available
    // Assert that Milestone 2's submit action is disabled or hidden while Milestone 1 is unapproved
    const milestone2SubmitBtn = page.getByRole('button', { name: /Submit milestone/i }).nth(1);
    await expect(milestone2SubmitBtn).toBeDisabled();
  });
});