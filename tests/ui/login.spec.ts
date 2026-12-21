import { test, expect } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test.describe('Login functionality', () => {
  test('should successfully login with valid credentials @smoke', async ({
    page,
    loginPage,
  }) => {
    test.skip(
      !environment.TEST_USERNAME || !environment.TEST_PASSWORD,
      'Configure UI credentials to run this scenario',
    );

    await loginPage.navigate('/login');

    await loginPage.login(
      environment.TEST_USERNAME!,
      environment.TEST_PASSWORD!,
    );

    await expect(page).toHaveURL(/dashboard/);
  });
});
