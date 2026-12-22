import { test, expect } from '../../src/fixtures/test.fixture';
import { TestDataFactory } from '../../src/utils/test-data.factory';

test('API execution 16 @execution @smoke: create user', async ({
  usersApi,
}) => {
  const payload = TestDataFactory.createUser();
  const response = await usersApi.createUser(payload);

  expect(response.status()).toBe(201);
  expect(await response.json()).toMatchObject({
    name: payload.name,
    email: payload.email,
    username: payload.username,
  });
});
