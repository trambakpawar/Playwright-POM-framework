import { test } from '../../src/fixtures/directory.fixture';

test.describe.skip('Direcory Test Cases navigation', () => {
  test('Search Customer', async ({ directoryPage }) => {
    await directoryPage.searchDirectory('Test', false, 0);
  });

  test('Reset the Directory Customer', async ({ directoryPage }) => {
    await directoryPage.searchDirectory('Test', false, 0);
    await directoryPage.resetDirectory();
  });
});
