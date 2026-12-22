import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('Regression execution 08 @regression: empty submit validation', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Required').first()).toBeVisible();
});
