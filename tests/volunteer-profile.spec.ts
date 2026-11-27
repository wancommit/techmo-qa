import { test, expect } from '@playwright/test';

test.describe('Tech Volunteer Profile Validation (#12, #13)', () => {
  test.fixme('Issue #12: Volunteer should not be able to save 0 causes or 0 skills', async ({ page }) => {
    await page.goto('https://www.techforchangemakers.org/');
    await page.getByRole('link', { name: 'Workspace', exact: true }).click();
    await page.getByRole('link', { name: 'Account' }).click();

    // Ensure at least 1 cause is selected first
    const causesRegion = page.getByRole('region', { name: 'Causes' });
    await causesRegion.getByRole('button').click();
    const firstCause = causesRegion.getByRole('checkbox').first();
    if (!(await firstCause.isChecked())) {
      await firstCause.check();
    }
    await page.getByRole('button', { name: /Save \d+ cause/i }).click();

    // Ensure at least 1 skill is selected first
    const skillsRegion = page.getByRole('region', { name: 'Skills' });
    await skillsRegion.getByRole('button').click();
    const firstSkill = skillsRegion.getByRole('checkbox').first();
    if (!(await firstSkill.isChecked())) {
      await firstSkill.check();
    }
    await page.getByRole('button', { name: /Save \d+ skill/i }).click();

    // Deselect all causes and verify saving 0 is blocked
    await causesRegion.getByRole('button').click();
    for (const checkbox of await causesRegion.getByRole('checkbox').all()) {
      if (await checkbox.isChecked()) {
        await checkbox.uncheck();
      }
    }
    await expect(page.getByRole('button', { name: /Save 0 causes/i })).toBeDisabled();

    // Deselect all skills and verify saving 0 is blocked
    await skillsRegion.getByRole('button').click();
    for (const checkbox of await skillsRegion.getByRole('checkbox').all()) {
      if (await checkbox.isChecked()) {
        await checkbox.uncheck();
      }
    }
    await expect(page.getByRole('button', { name: /Save 0 skills/i })).toBeDisabled();
  });

  test.fixme('Issue #13: Volunteer should not be able to select and save all 24 causes and 27 skills without a cap', async ({ page }) => {
    await page.goto('https://www.techforchangemakers.org/');
    await page.getByRole('link', { name: 'Workspace', exact: true }).click();
    await page.getByRole('link', { name: 'Account' }).click();

    // Attempt to select every Cause
    const causesRegion = page.getByRole('region', { name: 'Causes' });
    await causesRegion.getByRole('button').click();
    const causeCheckboxes = await causesRegion.getByRole('checkbox').all();
    for (const checkbox of causeCheckboxes) {
      if (!(await checkbox.isChecked())) {
        await checkbox.check();
      }
    }
    await expect(page.getByRole('button', { name: `Save ${causeCheckboxes.length} causes` })).toBeDisabled();

    // Attempt to select every Skill
    const skillsRegion = page.getByRole('region', { name: 'Skills' });
    await skillsRegion.getByRole('button').click();
    const skillCheckboxes = await skillsRegion.getByRole('checkbox').all();
    for (const checkbox of skillCheckboxes) {
      if (!(await checkbox.isChecked())) {
        await checkbox.check();
      }
    }
    await expect(page.getByRole('button', { name: `Save ${skillCheckboxes.length} skills` })).toBeDisabled();
  });
});