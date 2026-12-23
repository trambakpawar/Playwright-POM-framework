import { expect, test } from '@playwright/test';

test.skip('GET API Test', async ({ request }) => {
  const response = await request.get(
    'https://petstore.swagger.io/v2/pet/findByStatus?status=available',
  );
  // 1. Status code validation
  await expect(response.status()).toBe(200);

  // 2. Response header validation
  await expect(response.headers()['content-type']).toContain(
    'application/json',
  );

  // 3. Response body validation
  const responseBody = await response.json();

  // 5. Validate response is not empty
  await expect(responseBody.length).toBeGreaterThan(0);
  console.log(responseBody);
});
