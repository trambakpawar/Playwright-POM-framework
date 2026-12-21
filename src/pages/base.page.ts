import { type Page, expect } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(path = '/') {
    await this.page.goto(path);
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async expectTitle(title: string) {
    await expect(this.page).toHaveTitle(title);
  }

  async getCurrentUrl() {
    return this.page.url();
  }
}
