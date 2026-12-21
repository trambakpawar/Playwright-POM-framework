
import { test, expect } from '../../src/fixtures/test.fixture';
import { userSchema } from '../../src/schemas/user.schema';
import { TestDataFactory } from '../../src/utils/test-data.factory';

test.describe('Users API', () => {
  test('should retrieve a user @smoke', async ({ usersApi }) => {
    const response = await usersApi.getUser(1);

    expect(response.status()).toBe(200);

    const body: unknown = await response.json();
    const result = userSchema.safeParse(body);

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.id).toBe(1);
    }
  });

  test('should retrieve all users @regression', async ({ usersApi }) => {
    const response = await usersApi.getUsers();

    expect(response.status()).toBe(200);

    const users = await response.json();

    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
  });

  test('should create a user @regression', async ({ usersApi }) => {
    const user = TestDataFactory.createUser();

    const response = await usersApi.createUser(user);

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.name).toBe(user.name);
    expect(body.email).toBe(user.email);
    expect(body.id).toBeDefined();
  });
});
