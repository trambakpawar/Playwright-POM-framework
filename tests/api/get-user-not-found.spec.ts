import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 05 @execution @regression: get unknown user', async ({
  usersApi,
}) => {
  const response = await usersApi.getUser(999999);

  expect(response.status()).toBe(404);
});
