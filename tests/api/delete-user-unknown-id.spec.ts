import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 03 @execution @regression: delete unknown user id', async ({
  usersApi,
}) => {
  const response = await usersApi.deleteUser(999999);

  expect(response.status()).toBe(200);
});
