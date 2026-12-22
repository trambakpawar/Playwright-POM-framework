import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 04 @execution @smoke: delete user', async ({
  usersApi,
}) => {
  const response = await usersApi.deleteUser(1);

  expect(response.status()).toBe(200);
});
