import { test, expect } from '../../src/fixtures/test.fixture';
import { TestDataFactory } from '../../src/utils/test-data.factory';

test.describe('API and UI integration', () => {
  test('should create user data and validate API response', async ({
    usersApi,
  }) => {
    const user = TestDataFactory.createUser();

    const response = await usersApi.createUser(user);

    expect(response.status()).toBe(201);

    const createdUser = await response.json();

    expect(createdUser).toMatchObject({
      name: user.name,
      email: user.email,
    });
  });
});
