import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('UI execution 19 @smoke: login panel heading is visible', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
});
