import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 07 @execution @regression: filter users by username', async ({
  apiContext,
}) => {
  const response = await apiContext.get('/users?username=Bret');

  expect(response.status()).toBe(200);
  const users = (await response.json()) as Array<{ username: string }>;
  expect(users.length).toBeGreaterThan(0);
  expect(users.every((user) => user.username === 'Bret')).toBe(true);
});
