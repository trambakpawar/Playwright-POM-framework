import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 15 @execution @regression: create user with international name', async ({
  usersApi,
}) => {
  const response = await usersApi.createUser({
    name: 'Renée Müller',
    email: 'renee.execution@example.com',
    username: 'renee.execution',
  });

  expect(response.status()).toBe(201);
  expect((await response.json()).name).toBe('Renée Müller');
});
