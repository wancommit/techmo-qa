import { test as setup, expect } from '@playwright/test';
import path from 'path';

const volunteerFile = path.join(__dirname, '../sessions/volunteer.json');

setup('authenticate as Tech Volunteer', async ({ page }) => {
  await page.goto('https://www.techforchangemakers.org/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Sign in' }).click();

  await page.getByRole('textbox', { name: 'Email address' }).fill(process.env.VOLUNTEER_EMAIL!);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.VOLUNTEER_PASSWORD!);
  await page.getByRole('button', { name: 'Log in' }).click();

  // Wait for login to finish before saving session state
  await expect(page).not.toHaveURL(/\/(login|signin)/i);
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Sign in' })).toBeHidden();

  await page.context().storageState({ path: volunteerFile });
});