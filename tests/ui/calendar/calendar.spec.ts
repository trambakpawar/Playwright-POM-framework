import { test } from '@playwright/test';
import { CalendarPage } from '../../../src/pages/calendar.page';
test('Select any date from calendar', async ({ page }) => {
  const calendarPage = new CalendarPage(page);

  // Pass date directly to POM function
  await calendarPage.selectDate(19, 'Dec', 2200);
});
