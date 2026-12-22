import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('Regression execution 12 @regression: Enter key stability', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await page.getByRole('textbox', { name: 'Password' }).fill('invalid-secret');
  await page
    .getByRole('textbox', { name: 'Username' })
    .fill('invalid-regression');
  await page.getByRole('textbox', { name: 'Password' }).press('Enter');
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});
