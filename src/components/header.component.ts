
import { type Locator, type Page } from '@playwright/test';

export class HeaderComponent {
  readonly header: Locator;

  constructor(page: Page) {
    this.header = page.getByRole('banner');
  }

  async expectVisible(): Promise<void> {
    await this.header.waitFor({ state: 'visible' });
  }
}
