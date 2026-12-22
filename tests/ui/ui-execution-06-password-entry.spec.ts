import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('UI execution 06 @regression: password accepts text input', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  const password = page.getByRole('textbox', { name: 'Password' });
  await password.fill('execution-secret');
  await expect(password).toHaveValue('execution-secret');
});
