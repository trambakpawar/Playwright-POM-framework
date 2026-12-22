import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 19 @execution @smoke: replace user', async ({
  usersApi,
}) => {
  const response = await usersApi.updateUser(1, {
    name: 'Execution Replaced',
    email: 'execution.replaced@example.com',
    username: 'execution.replaced',
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.name).toBe('Execution Replaced');
});
