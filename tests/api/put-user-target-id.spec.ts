import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 20 @execution @smoke: replace target user id', async ({
  usersApi,
}) => {
  const response = await usersApi.updateUser(2, {
    name: 'Execution Target',
    email: 'execution.target@example.com',
    username: 'execution.target',
  });

  expect(response.status()).toBe(200);
  expect((await response.json()).name).toBe('Execution Target');
});
