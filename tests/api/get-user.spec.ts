import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 06 @execution @smoke: get user', async ({ usersApi }) => {
  const response = await usersApi.getUser(1);

  expect(response.status()).toBe(200);
  expect((await response.json()).id).toBe(1);
});
