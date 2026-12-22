import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 14 @execution @smoke: create user echo', async ({
  usersApi,
}) => {
  const payload = {
    name: 'Echo Execution',
    email: 'execution.echo@example.com',
    username: 'execution.echo',
  };
  const response = await usersApi.createUser(payload);

  expect(response.status()).toBe(201);
  expect(await response.json()).toMatchObject(payload);
});
