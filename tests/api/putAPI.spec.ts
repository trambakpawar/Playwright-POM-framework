import { test, expect } from '@playwright/test';

test.skip('Post API Test', async ({ request }) => {
  const response = await request.put('https://petstore.swagger.io/v2/pet', {
    data: {
      id: 0,
      category: {
        id: 123,
        name: 'Sheruji',
      },
      name: 'doggie',
      photoUrls: ['www.example.com/photo001.jpg'],
      tags: [
        {
          id: 0,
          name: 'Sheruji',
        },
      ],
      status: 'available',
    },
  });

  await expect(response.status()).toBe(200);

  // 2. Response header validation
  await expect(response.headers()['content-type']).toContain(
    'application/json',
  );

  // 3. Response body validation
  const responseBody = await response.json();

  // 4. ID validation
  await expect(responseBody.id).toBeTruthy();

  // 5. Name validation
  await expect(responseBody.name).toBe('doggie');

  // 6. Category validation
  await expect(responseBody.category.id).toBe(123);
  await expect(responseBody.category.name).toBe('Sheruji');

  // 7. Photo URL validation
  await expect(responseBody.photoUrls).toContain(
    'www.example.com/photo001.jpg',
  );

  // 8. Tags validation
  await expect(responseBody.tags[0].id).toBe(0);
  await expect(responseBody.tags[0].name).toBe('Sheruji');

  // 9. Status validation
  await expect(responseBody.status).toBe('available');

  console.log(responseBody);
});
