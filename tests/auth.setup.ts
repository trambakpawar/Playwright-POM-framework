import { test as setup } from '@playwright/test';
import path from 'path';
import { LoginPage } from '../src/pages/login.page';
import { environment } from '../src/config/environment.config';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup.skip('authenticate', async ({ page }) => {
  const { TEST_USERNAME: username, TEST_PASSWORD: password } = environment;

  if (!username || !password) {
    setup.skip(true, 'TEST_USERNAME and TEST_PASSWORD are not configured');
    return;
  }

  const loginPageObject = new LoginPage(page);
  // Perform authentication steps. Replace these actions with your own.
  await loginPageObject.navigate('/');
  await loginPageObject.login(username, password);
  await loginPageObject.verifyLoginSuccess();
  await loginPageObject.expectTitle('OrangeHRM');

  // Save authentication state to a file for reuse in other tests
  await page.context().storageState({ path: authFile });
});
