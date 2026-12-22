import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('UI execution 09 @regression: password is required when username is provided', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await page.getByRole('textbox', { name: 'Username' }).fill('ui.execution');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByText('Required')).toBeVisible();
});
