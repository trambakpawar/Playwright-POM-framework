import { test as setup } from '@playwright/test';
import path from 'path';
import { LoginPage } from '../src/pages/login.page';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {

  const loginPageObject = new LoginPage(page);
  // Perform authentication steps. Replace these actions with your own.
  await loginPageObject.navigate('/');
  await loginPageObject.login('admin', 'admin123');
  await loginPageObject.verifyLoginSuccess();
  await loginPageObject.expectTitle('OrangeHRM');
 
  // Save authentication state to a file for reuse in other tests
  await page.context().storageState({ path: authFile });
});