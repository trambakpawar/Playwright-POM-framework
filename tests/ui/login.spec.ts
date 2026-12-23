import { test } from '../../src/fixtures/test.fixture';
import { LoginPage } from '../../src/pages/login.page';
import { environment } from '../../src/config/environment.config';

test.describe.skip('Login functionality', () => {
  test.use({
    storageState: {
      cookies: [],
      origins: [],
    },
  });
  test('should successfully login with valid credentials', async ({ page }) => {
    const loginPageObject = new LoginPage(page);

    await loginPageObject.navigate('/');

    await loginPageObject.login(
      environment.TEST_USERNAME!,
      environment.TEST_PASSWORD!,
    );

    await loginPageObject.verifyLoginSuccess();

    await loginPageObject.expectTitle('OrangeHRM');

    const currentUrl = await loginPageObject.getCurrentUrl();

    console.log('Current URL after login:', currentUrl);
  });
});
