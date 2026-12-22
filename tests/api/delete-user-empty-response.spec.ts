import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 01 @execution @smoke: delete user returns a response', async ({
  usersApi,
}) => {
  const response = await usersApi.deleteUser(1);

  expect(response.status()).toBe(200);
});
