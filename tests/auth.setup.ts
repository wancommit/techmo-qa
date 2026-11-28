import { test as setup, expect, Page } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const sessionsDir = path.join(__dirname, '../sessions');
const volunteerFile = path.join(sessionsDir, 'volunteer.json');
const changemakerFile = path.join(sessionsDir, 'changemaker.json');

async function loginAndSaveState(
  page: Page,
  email: string | undefined,
  password: string | undefined,
  sessionPath: string,
  roleLabel: string
) {
  const cleanEmail = email?.trim();
  const cleanPassword = password?.trim();

  if (!cleanEmail || !cleanPassword) {
    throw new Error(`Missing credentials for ${roleLabel}`);
  }

  fs.mkdirSync(sessionsDir, { recursive: true });

  await page.goto('https://www.techforchangemakers.org/');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Sign in' }).click();

  await page.getByRole('textbox', { name: 'Email address' }).fill(cleanEmail);
  await page.getByRole('textbox', { name: 'Password' }).fill(cleanPassword);
  await page.getByRole('button', { name: 'Log in' }).click();

  try {
    await expect(page).not.toHaveURL(/\/(login|signin)/i, { timeout: 15000 });
  } catch (err) {
    const pageAlert = await page.locator('[role="alert"], form').innerText().catch(() => '');
    throw new Error(
      `Login did not redirect for ${roleLabel} (still at ${page.url()}). Form/alert text:\n${pageAlert}`
    );
  }

  await expect(
    page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Sign in' })
  ).toBeHidden({ timeout: 10000 });

  await page.context().storageState({ path: sessionPath });
}

setup('authenticate as Tech Volunteer', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.VOLUNTEER_EMAIL,
    process.env.VOLUNTEER_PASSWORD,
    volunteerFile,
    'Tech Volunteer'
  );
});

setup('authenticate as ChangeMaker', async ({ page }) => {
  await loginAndSaveState(
    page,
    process.env.CHANGEMAKER_EMAIL,
    process.env.CHANGEMAKER_PASSWORD,
    changemakerFile,
    'ChangeMaker'
  );
});