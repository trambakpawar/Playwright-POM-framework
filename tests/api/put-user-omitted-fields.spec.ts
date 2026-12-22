import { test, expect } from '../../src/fixtures/test.fixture';

test('API execution 18 @execution @regression: replace user with omitted fields', async ({
  apiContext,
}) => {
  const response = await apiContext.put('/users/1', {
    data: { name: 'Execution Replacement' },
  });

  expect(response.status()).toBe(200);
});
