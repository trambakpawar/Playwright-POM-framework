import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 12 @execution @regression: patch unknown user id', async ({
  usersApi,
}) => {
  const response = await usersApi.patchUser(999999, {
    name: 'Unknown Execution User',
  });

  expect(response.status()).toBe(200);
});
