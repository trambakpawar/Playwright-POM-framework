import { Page, Locator, expect } from '@playwright/test';

export class CalendarPage {
  readonly page: Page;
  readonly subtitle: Locator;
  readonly calendars: Locator;
  readonly years: Locator;

  constructor(page: Page) {
    this.page = page;
    this.subtitle = page.locator('.subtitle').first();
    this.calendars = page.locator('nb-calendar').first();
    this.years = this.calendars.locator('nb-calendar-year-cell');
  }

  async selectDate(day: number, month: string, year: number) {
    // Navigate to calendar page
    await this.page.goto(
      'https://playground.bondaracademy.com/pages/extra-components/calendar',
    );

    // Verify page title and URL
    await expect(this.page).toHaveTitle('ui-playground-bondaracademy');
    await expect(this.page).toHaveURL(/\/calendar$/);

    // Get current date
    const today = new Date();
    const currentDay = today.getDate();
    const currentYear = today.getFullYear();

    const currentMonth = today.toLocaleString('en-US', {
      month: 'short',
    });

    const currentFullMonth = today.toLocaleString('en-US', {
      month: 'long',
    });

    // Verify today's date
    await expect(this.subtitle).toContainText(
      `${currentMonth} ${currentDay}, ${currentYear}`,
    );

    // Open year/month selection
    await this.page
      .getByRole('button', {
        name: currentFullMonth,
      })
      .first()
      .click();

    // Navigate to target year
    let attempts = 0;
    const maxAttempts = 100;

    while (attempts < maxAttempts) {
      const firstYear = Number(await this.years.first().innerText());

      const lastYear = Number(await this.years.last().innerText());

      if (year < firstYear) {
        await this.page.getByRole('button').nth(3).click();
      } else if (year > lastYear) {
        await this.page.getByRole('button').nth(4).click();
      } else {
        break;
      }

      attempts++;
    }

    // Verify target year is within range
    const firstYear = Number(await this.years.first().innerText());

    const lastYear = Number(await this.years.last().innerText());

    if (year < firstYear || year > lastYear) {
      throw new Error(`Year ${year} is outside the supported calendar range`);
    }

    // Select year
    await this.calendars.getByText(`${year}`, { exact: true }).click();

    // Select month
    await this.calendars.getByText(month, { exact: true }).click();

    // Select day
    await this.calendars.getByText(`${day}`, { exact: true }).first().click();

    // Verify selected date
    await expect(this.subtitle).toContainText(`${month} ${day}, ${year}`);
  }
}
