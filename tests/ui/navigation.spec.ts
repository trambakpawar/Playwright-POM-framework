import { test } from '../../src/fixtures/test.fixture';
import { environment } from '../../src/config/environment.config';

test.describe('Application navigation', () => {
  test('should display application header @regression', async ({
    page,
    header,
  }) => {
    test.skip(
      environment.UI_BASE_URL === 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
      'Configure UI_BASE_URL to a real application to run this scenario',
    );

    await page.goto('/');

    await header.expectVisible();
  });
});
