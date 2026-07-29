import { test, expect } from '@playwright/test';

test('has title and login flow', async ({ page }) => {
  await page.goto('http://localhost:5173/login');

  // Expect a title
  await expect(page).toHaveTitle(/SmartVision/);

  // Click login for demo user
  await page.click('text=Alisher Qodirov');
  
  // Wait for navigation
  await page.waitForURL('**/live');

  // Expect header to contain user name
  await expect(page.locator('header')).toContainText('Alisher Qodirov');
});
