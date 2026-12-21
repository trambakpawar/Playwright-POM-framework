import { test } from '../../src/fixtures/directory.fixture';
import { environment } from '../../src/config/environment.config';

test.describe('Direcory Test Cases navigation', () => {
  test.skip(
    !environment.TEST_USERNAME || !environment.TEST_PASSWORD,
    'TEST_USERNAME and TEST_PASSWORD are not configured',
  );

  test('Search Customer', async ({ directoryPage }) => {
    await directoryPage.searchDirectory('Test', false, 0);
  });

  test('Reset the Directory Customer', async ({ directoryPage }) => {
    await directoryPage.searchDirectory('Test', false, 0);
    await directoryPage.resetDirectory();
  });
});
