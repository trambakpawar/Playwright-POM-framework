import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('E2E execution 14 @regression: reset username field', async ({ page }) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await page.getByText('Forgot your password?').click();
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
});
