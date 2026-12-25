import { Page, Locator } from '@playwright/test';

export class CalendarPage {
  readonly page: Page;
  readonly calendars: Locator;
  readonly years: Locator;

  constructor(page: Page) {
    this.page = page;
    const calendarContainer = page.locator('.calendar-container').last();
    this.calendars = calendarContainer.locator('nb-calendar');
    this.years = this.calendars.locator('nb-calendar-year-cell');
  }

  async navigateToCalendar() {
    await this.page.goto(
      'https://playground.bondaracademy.com/pages/extra-components/calendar',
    );
  }

  async selectDate(day: number, month: string, year: number) {
    // Open year/month selection
    const today = new Date();
    const currentFullMonth = today.toLocaleString('en-US', {
      month: 'long',
    });

    await this.page
      .getByRole('button', {
        name: currentFullMonth,
      })
      .last()
      .click();

    // Navigate to target year
    let attempts = 0;
    const maxAttempts = 100;

    while (attempts < maxAttempts) {
      const firstYear = Number(await this.years.first().innerText());
      const lastYear = Number(await this.years.last().innerText());

      if (year < firstYear) {
        await this.page
          .getByRole('button')
          .filter({ hasText: /^$/ })
          .nth(5)
          .click();
      } else if (year > lastYear) {
        await this.page
          .getByRole('button')
          .filter({ hasText: /^$/ })
          .nth(6)
          .click();
      } else {
        break;
      }

      attempts++;
    }

    // Verify year range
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
    const selectedDay = this.calendars.getByText(`${day}`, { exact: true });

    await selectedDay.click();

    // Get price
    const dateCell = selectedDay.locator('..');
    const priceText = await dateCell.locator('.caption').innerText();

    return priceText;
  }
}
