import { test, expect } from '@playwright/test';

test('Get Pet by ID', async ({ request }) => {

    // Send GET request
    const response = await request.get(
        'https://petstore.swagger.io/v2/pet/1'
    );

    // Validate status code
    expect(response.status()).toBe(200);

    // Convert response to JSON
    const body = await response.json();

    // Print response
    console.log(body);

    // Validate response fields
    expect(body.id).toBe(1);
    expect(body.name).toBeTruthy();
    expect(body.status).toBe('available');
});