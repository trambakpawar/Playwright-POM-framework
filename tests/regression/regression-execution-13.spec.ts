import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('Regression execution 13 @regression: forgot password navigation', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await page.getByText('Forgot your password?').click();
  await expect(page).toHaveURL(/requestPasswordResetCode/);
});
