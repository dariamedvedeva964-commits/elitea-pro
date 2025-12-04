import { test, expect } from '@playwright/test';

test('Navigate to Documentation Page', async ({ page }) => {
  // Step 1: Navigate to the https://elitea.ai website
  await page.goto('https://elitea.ai');

  // Step 2: Click on Documentation link
  await page.locator('a[href="/docs"]').click();

  // Step 3: Wait until the URL contains 'docs'
  await expect(page).toHaveURL(/.*docs/);

  // Close the browser
  await page.close();
});