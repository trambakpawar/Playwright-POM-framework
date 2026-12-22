import { test, expect } from '@playwright/test';

test.skip('PATCH API Test', async ({ request }) => {
  const response = await request.patch(
    'https://jsonplaceholder.typicode.com/posts/1',
    {
      data: {
        title: 'Tommy',
        body: 'Pet status updated',
      },
    },
  );

  // Status code validation
  await expect(response.status()).toBe(200);

  // Response body
  const responseBody = await response.json();

  // Assertions
  await expect(responseBody.id).toBe(1);
  await expect(responseBody.title).toBe('Tommy');
  await expect(responseBody.body).toBe('Pet status updated');

  console.log(JSON.stringify(responseBody, null, 2));
});
