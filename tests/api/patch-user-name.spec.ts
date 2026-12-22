import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 11 @execution @regression: patch user name', async ({
  usersApi,
}) => {
  const response = await usersApi.patchUser(1, {
    name: 'Execution Name',
  });

  expect(response.status()).toBe(200);
  expect((await response.json()).name).toBe('Execution Name');
});
