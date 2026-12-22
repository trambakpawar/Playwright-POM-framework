import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('UI execution 14 @regression: reset password page has username field', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await page.getByText('Forgot your password?').click();
  await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
});
