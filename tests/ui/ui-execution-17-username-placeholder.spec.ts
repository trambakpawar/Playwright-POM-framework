import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test('UI execution 17 @regression: username has placeholder text', async ({
  page,
}) => {
  await page.context().clearCookies();
  await page.goto(
    new URL('/web/index.php/auth/login', environment.UI_BASE_URL).toString(),
  );
  await expect(page.getByRole('textbox', { name: 'Username' })).toHaveAttribute(
    'placeholder',
    'Username',
  );
});
