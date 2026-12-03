import { test, expect } from '@playwright/test';

test('Post Pet', async ({ request }) => {

    const response = await request.post('https://petstore.swagger.io/v2/pet', {
        data: {
            id: 6,
        category: {
          id: 0,
          name: 'string'
        },
        name: 'Sheru',
        photoUrls: ['string'],
        tags: [
          {
            id: 0,
            name: 'string'
          }
        ],
        status: 'available'
      }
    }
);
 expect(response.status()).toBe(200);

  const body = await response.json();

  console.log(body);

  expect(body.id).toBe(6);
  expect(body.name).toBe('Sheru');
  expect(body.status).toBe('available');
});