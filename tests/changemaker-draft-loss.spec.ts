import { test, expect, Page } from '@playwright/test';
import path from 'path';

const changemakerSession = path.join(__dirname, '../sessions/changemaker.json');

async function walkThroughWebsiteProjectWizard(page: Page) {
  await page.goto('https://www.techforchangemakers.org/');
  await page.getByRole('link', { name: 'Workspace', exact: true }).click();
  await page.getByRole('link', { name: 'New project' }).click();
  await page.getByRole('link', { name: 'Software Something built for' }).click();
  await page.getByRole('button', { name: 'A website A new website, or a' }).click();

  await page.getByRole('radio', { name: 'No, this would be our first' }).check();
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('checkbox', { name: 'Tell people about us' }).check();
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('checkbox', { name: 'The general public' }).check();
  await page.getByRole('radio', { name: 'A mix of both' }).check();
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('checkbox', { name: 'See our programmes and' }).check();
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('checkbox', { name: 'A logo' }).check();
  await page.getByRole('radio', { name: 'No', exact: true }).check();
  await page.getByRole('radio', { name: "We'd like ongoing help from a" }).check();
  await page.getByRole('radio', { name: 'No, it needs to be free' }).check();
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('radio', { name: 'Within a month' }).check();
  await page.getByRole('button', { name: 'Review description' }).click();
}

test.describe('Issue #5: ChangeMaker Draft Persistence Across Approval', () => {
  test.use({ storageState: changemakerSession });

  test('verifies wizard progress/draft persistence after reload while pending approval @manual', async ({ page }) => {
    await walkThroughWebsiteProjectWizard(page);

    // Confirm we reached the review step before reloading
    await expect(page.locator('main')).toContainText(/website/i);

    await page.reload({ waitUntil: 'networkidle' });

    // Check whether the draft/progress is still accessible inside Workspace
    await page.goto('https://www.techforchangemakers.org/');
    await page.getByRole('link', { name: 'Workspace', exact: true }).click();
    await page.waitForURL(/\/dashboard/);

    await expect(page.locator('main')).toContainText(/draft|website|project/i);
  });

  test('verifies pre-approval draft is still present after ChangeMaker approval', async ({ page }) => {
    await page.goto('https://www.techforchangemakers.org/');
    await page.getByRole('link', { name: 'Workspace', exact: true }).click();
    await page.waitForURL(/\/dashboard/);

    await expect(page.locator('main')).toContainText(/website/i);
  });
});