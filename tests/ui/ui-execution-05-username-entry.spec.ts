import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('UI execution 05 @regression: username accepts text input', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  const username = page.getByRole('textbox', { name: 'Username' });
  await username.fill('ui.execution');
  await expect(username).toHaveValue('ui.execution');
});
