import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 13 @execution @regression: create user with custom name', async ({
  usersApi,
}) => {
  const response = await usersApi.createUser({
    name: 'Custom Execution User',
    email: 'execution.custom@example.com',
    username: 'execution.custom',
  });

  expect(response.status()).toBe(201);
  expect((await response.json()).name).toBe('Custom Execution User');
});
