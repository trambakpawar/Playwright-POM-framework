import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 08 @execution @smoke: get all users', async ({
  usersApi,
}) => {
  const response = await usersApi.getUsers();

  expect(response.status()).toBe(200);
  expect(Array.isArray(await response.json())).toBe(true);
});
