import { test, expect } from '../../src/fixtures/test.fixture';
import { TestDataFactory } from '../../src/utils/test-data.factory';

test('API execution 17 @execution @regression: replace unknown user', async ({
  apiContext,
}) => {
  const response = await apiContext.put('/users/999999', {
    data: TestDataFactory.createUser(),
  });

  expect(response.status()).toBe(404);
});
