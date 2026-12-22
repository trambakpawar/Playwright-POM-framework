import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 09 @execution @regression: patch user email', async ({
  usersApi,
}) => {
  const response = await usersApi.patchUser(1, {
    email: 'execution.updated@example.com',
  });

  expect(response.status()).toBe(200);
  expect((await response.json()).email).toBe('execution.updated@example.com');
});
