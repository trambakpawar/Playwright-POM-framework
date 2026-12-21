
import { test } from '../../src/fixtures/test.fixture';

test.describe('Application navigation', () => {
  test('should display application header @regression', async ({
    page,
    header
  }) => {
    await page.goto('/');

    await header.expectVisible();
  });
});
