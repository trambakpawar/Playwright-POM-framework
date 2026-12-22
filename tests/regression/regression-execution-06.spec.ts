import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('Regression execution 06 @regression: password input stability', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  const password = page.getByRole('textbox', { name: 'Password' });
  await password.fill('regression.secret');
  await expect(password).toHaveValue('regression.secret');
});
