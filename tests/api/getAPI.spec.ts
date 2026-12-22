import { expect, test } from '@playwright/test';

test('GET API Test', async ({ request }) => {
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

  // 4. Validate response is an array
  await expect(responseBody).toBeInstanceOf(Array);

  // 5. Validate response is not empty
  await expect(responseBody.length).toBeGreaterThan(0);

  for (const pet of responseBody) {
    // Mandatory ID validation
    await expect(pet).toHaveProperty('id');
    await expect(typeof pet.id).toBe('number');

    // Status validation
    await expect(pet).toHaveProperty('status');
    await expect(typeof pet.status).toBe('string');
    await expect(pet.status).toBe('available');

    // Optional name validation
    if (pet.name !== undefined) {
      await expect(typeof pet.name).toBe('string');
    }

    // Optional category validation
    if (pet.category !== undefined) {
      await expect(pet.category).toBeInstanceOf(Object);
    }

    // Optional photoUrls validation
    if (pet.photoUrls !== undefined) {
      await expect(pet.photoUrls).toBeInstanceOf(Array);
    }

    // Optional tags validation
    if (pet.tags !== undefined) {
      await expect(pet.tags).toBeInstanceOf(Array);
    }
  }
  console.log(responseBody);
});
