import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('UI execution 07 @smoke: password is masked', async ({ page }) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  const password = page.locator('input[name="password"]');
  await expect(password).toHaveAttribute('type', 'password');
  await password.fill('execution-secret');
  await expect(password).toHaveValue('execution-secret');
});
