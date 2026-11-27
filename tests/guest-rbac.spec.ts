import { test, expect } from '@playwright/test';

test.describe('Charter 01 & 03: Unauthenticated RBAC & Route Guards', () => {
  test('guest visiting protected ChangeMaker dashboard is redirected to login', async ({ page }) => {
    // 1. Attempt to open protected route as an unauthenticated guest
    await page.goto('/dashboard/projects/');

    // 2. Expect redirect away from /dashboard/projects/ to the sign-in flow
    await expect(page).not.toHaveURL(/\/dashboard\/projects/);
  });

  test('navigating to a non-existent project URL returns 404', async ({ page }) => {
    // 1. Navigate to an invalid project ID (Charter 03 check)
    const response = await page.goto('/projects/nonexistent-project-id-99999');

    // 2. Verify graceful 404 handling instead of a 500 server crash
    expect(response?.status()).toBe(404);
  });
});