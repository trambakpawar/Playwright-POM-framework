import { expect, Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class DirectoryPage extends BasePage {
  readonly page: Page;
  readonly directoryLink: Locator;
  readonly employeeNameFieldWrapper: Locator;
  readonly autocompleteInputWrapper: Locator;
  readonly employeeNameInput: Locator;
  readonly jobTitleDropdown: Locator;
  readonly locationDropdown: Locator;
  readonly resetButton: Locator;
  readonly searchButton: Locator;
  readonly resultCards: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.directoryLink = page.getByRole('link', { name: 'Directory' });
    this.employeeNameFieldWrapper = page
      .locator('div')
      .filter({ hasText: /^Employee Name$/ })
      .nth(1);
    this.autocompleteInputWrapper = page.locator(
      '.oxd-autocomplete-text-input',
    );
    this.employeeNameInput = page.getByRole('textbox', {
      name: 'Type for hints...',
    });
    this.jobTitleDropdown = page.getByText('-- Select --').first();
    this.locationDropdown = page.getByText('-- Select --').nth(2);
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resultCards = page.locator('.oxd-sheet');
  }

  async searchDirectory(
    name: string,
    selectFirstOption = false,
    cardIndex = 0,
  ) {
    await this.directoryLink.click();
    await expect(this.employeeNameInput).toBeVisible();
    await this.employeeNameFieldWrapper.click();
    await this.autocompleteInputWrapper.click();
    await this.jobTitleDropdown.click();
    await this.locationDropdown.click();
    await this.employeeNameInput.click();
    await this.employeeNameInput.fill(name);

    if (selectFirstOption) {
      const firstOption = this.page.getByRole('option').first();
      await firstOption.waitFor({ state: 'visible' });
      await firstOption.click();
    }

    await this.searchButton.click();
    await this.resultCards.nth(cardIndex).click();
  }

  async resetDirectory() {
    await this.resetButton.click();
  }
}
