import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 10 @execution @regression: patch multiple user fields', async ({
  usersApi,
}) => {
  const response = await usersApi.patchUser(1, {
    name: 'Execution User',
    email: 'execution.multi@example.com',
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.name).toBe('Execution User');
  expect(body.email).toBe('execution.multi@example.com');
});
