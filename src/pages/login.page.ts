import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly dashboardLink: Locator;
  readonly dashboardHeading: Locator;
  readonly adminLink: Locator;
  readonly pimLink: Locator;
  readonly leaveLink: Locator;

  constructor(page: Page) {
    super(page);

    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
    this.adminLink = page.getByRole('link', { name: 'Admin' });
    this.pimLink = page.getByRole('link', { name: 'PIM' });
    this.leaveLink = page.getByRole('link', { name: 'Leave' });
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifyLoginSuccess() {
    await expect(this.dashboardHeading).toBeVisible();
    await expect(this.dashboardLink).toBeVisible();
    await expect(this.adminLink).toBeVisible();
    await expect(this.pimLink).toBeVisible();
    await expect(this.leaveLink).toBeVisible();
  }
}
