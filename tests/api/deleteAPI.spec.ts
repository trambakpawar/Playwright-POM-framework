import { test, expect } from '@playwright/test';
test.skip('deleteAPI should return success message', async ({ request }) => {
  const response = await request.delete(
    'https://jsonplaceholder.typicode.com/posts/1',
  );
  await expect(response.status()).toBe(200);
  const responseBody = await response.json();

  console.log(responseBody);
});
