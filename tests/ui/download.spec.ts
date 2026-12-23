import { test, expect } from '@playwright/test';
import path from 'path';

test('Testing download functionality', async ({ page }) => {
  await page.goto(
    'https://playground.bondaracademy.com/pages/extra-components/pdf-download',
  );
  await expect(page).toHaveTitle('ui-playground-bondaracademy');

  const header = page.getByText('Download PDF on Click');
  await expect(header).toBeVisible();
  await expect(header).toHaveText('Download PDF on Click');

  const downloadButton = page.getByRole('button', { name: 'Download PDF' });
  await expect(downloadButton).toBeVisible();

  await downloadButton.click();
  const download = await page.waitForEvent('download');
  const downloadPath = path.resolve(
    'test-data/downloads',
    download.suggestedFilename(),
  );

  // Print downloaded file path
  await download.saveAs(downloadPath);

  console.log(await download.path());
  expect(download.suggestedFilename()).toContain('.pdf');
});
