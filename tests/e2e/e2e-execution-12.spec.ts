import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('E2E execution 12 @regression: Enter submission', async ({ page }) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await page.getByRole('textbox', { name: 'Username' }).fill('invalid-e2e');
  await page.getByRole('textbox', { name: 'Password' }).fill('invalid-secret');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});
