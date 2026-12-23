import { test, expect } from '@playwright/test';
import userData from '../../../test-data/addUser.json';

test.beforeEach(async ({ page }) => {
  await page.goto(
    'https://playground.bondaracademy.com/pages/tables/smart-table',
  );
  const header = page.locator('nb-card-header');
  await expect(header).toBeVisible();
  await expect(header).toHaveText('Smart Table');
});

test('Testing the Tables data', async ({ page }) => {
  const tableBody = page.locator('nb-card-body');
  await expect(tableBody).toBeVisible();
  const headers = await page.getByRole('columnheader').allInnerTexts();

  console.log(headers);
  await expect(page.getByRole('columnheader')).toContainText([
    'ID',
    'First Name',
    'Last Name',
    'Username',
    'E-mail',
    'Age',
  ]);
});

test('Deleting the Tables data', async ({ page }) => {
  for (let i = 0; i < 5; i++) {
    const row = page.locator('tbody tr').first();

    // Get the name from the current row
    const firstName = await row.locator('td').nth(2).innerText();
    const lastName = await row.locator('td').nth(3).innerText();
    const fullName = `${firstName} ${lastName}`;
    const deleteButton = page
      .getByRole('link')
      .filter({ hasText: /^$/ })
      .nth(5);

    page.once('dialog', async (dialog) => {
      await dialog.accept();
    });

    await deleteButton.click();
    console.log(`Deleted user is : ${fullName}`);
  }
});

test('Adding new user to table', async ({ page }) => {
  const user = userData.userdata;

  const addLink = page
    .locator('thead')
    .getByRole('link')
    .filter({ hasText: /^$/ });

  addLink.click();
  await page.waitForTimeout(2000);
  for (const [placeholder, value] of Object.entries(userData.userdata)) {
    await page.getByPlaceholder(placeholder).last().fill(String(value));
  }

  // Save the record
  await page.locator('.nb-checkmark').click();
  await page.waitForTimeout(2000);

  // Verify the record
  // Locate the row using unique ID
  const row = page.getByRole('row').filter({
    has: page.getByRole('cell', {
      name: String(user.ID),
      exact: true,
    }),
  });

  // Verify all values in that specific row
  for (const value of Object.values(user)) {
    await expect(
      row.getByRole('cell', {
        name: String(value),
        exact: true,
      }),
    ).toBeVisible();
  }
});
