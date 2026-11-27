import { test, expect } from '@playwright/test';

test.describe('Charter 01: Guest Equipment Donation (#1 & #2)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.techforchangemakers.org/');
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Donate' }).click();
    await page.getByRole('tab', { name: 'Give equipment' }).click();
  });

 test('issue #1: guest can select multiple equipment items', async ({ page }) => {
    // 1. Click the visible label cards (how a user interacts with custom styled checkboxes)
    await page.locator('label').filter({ hasText: 'Laptops & computers' }).click();
    await page.locator('label').filter({ hasText: 'Internet connection' }).click();

    // 2. Assert that both underlying checkboxes are now checked
    await expect(page.getByRole('checkbox', { name: 'Laptops & computers' })).toBeChecked();
    await expect(page.getByRole('checkbox', { name: 'Internet connection' })).toBeChecked();
  });

  test.fixme('issue #2: submitting blank required fields shows validation feedback', async ({ page }) => {
    await page.getByRole('button', { name: 'Offer this equipment' }).click();

    // Update this assertion once you confirm the exact validation message/state expected
    await expect(page.getByText(/required|please/i)).toBeVisible();
  });

test.fixme('Issue #3: post-donation confirmation CTA should not route guest donors to volunteer-framed /projects/', async ({ page }) => {
    // Arrange: navigate to Give equipment tab
    await page.goto('https://www.techforchangemakers.org/');
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Donate' }).click();
    await page.getByRole('tab', { name: 'Give equipment' }).click();

    // Act: complete and submit valid equipment donation
    await page.locator('label').filter({ hasText: 'Laptops & computers' }).click();
    await expect(page.getByRole('checkbox', { name: 'Laptops & computers' })).toBeChecked();

    await page.getByRole('textbox', { name: 'Where is it now?' }).fill('Accra');
    await page.getByRole('textbox', { name: 'Tell us about it' }).fill('QA Automation Test - Ignore');
    await page.getByRole('textbox', { name: 'Your name' }).fill('QA Test');
    await page.getByRole('textbox', { name: 'Email address' }).fill('qatest@gmail.com');
    await page.getByRole('button', { name: 'Offer this equipment' }).click();

    // Click post-donation confirmation CTA
    await page.getByRole('link', { name: /See the ChangeMakers you/i }).click();

    // Assert: guest donor should not land on the Tech Volunteer projects catalog
    await expect(page).not.toHaveURL(/\/projects\/?$/);
  });



});