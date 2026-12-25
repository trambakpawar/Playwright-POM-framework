import { test, expect } from '@playwright/test';
import { CalendarPage } from '../../../src/pages/calendarPrice.page';

test('Select any date from calendar', async ({ page }) => {
  const calendarPage = new CalendarPage(page);

  await calendarPage.navigateToCalendar();

  const price = await calendarPage.selectDate(23, 'Jan', 2045);

  console.log('Selected date price:', price);

  expect(price).toBeTruthy();
});
