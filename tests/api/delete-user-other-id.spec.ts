import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 02 @execution @smoke: delete another user id', async ({
  usersApi,
}) => {
  const response = await usersApi.deleteUser(2);

  expect(response.status()).toBe(200);
});
