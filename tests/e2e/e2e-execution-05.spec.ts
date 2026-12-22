import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('E2E execution 05 @regression: username entry', async ({ page }) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  const username = page.getByRole('textbox', { name: 'Username' });
  await username.fill('e2e.user');
  await expect(username).toHaveValue('e2e.user');
});
