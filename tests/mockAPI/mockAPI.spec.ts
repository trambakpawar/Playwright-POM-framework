import { expect, test } from '@playwright/test';
import tags from '../../test-data/tags.json';

test('should display custom tags', async ({ page }) => {
  await page.route('**/**/api/tags', async (route) => {
    await route.fulfill({
      body: JSON.stringify(tags),
    });
  });

  // Now open the application
  await page.goto('https://conduit.bondaracademy.com/');

  // Verify the mocked data is displayed
  await expect(page.locator('.tag-list')).toContainText('Sheruji');
});
