import { test, expect } from '@playwright/test';

test('Get Pet by ID', async ({ request }) => {

    // Send GET request
    //const response = await request.get(
      //  'https://petstore.swagger.io/v2/pet/findByStatus?status=available'
    //);

const response = await request.get(
        'https://petstore.swagger.io/v2/pet/2'
    );

    // Validate status code
    expect(response.status()).toBe(200);

    // Convert response to JSON
    const body = await response.json();

    // Print response
    console.log(body);


   // console.log(Array.isArray(body));
//console.log(body.length);
    // Validate response fields
    expect(body.id).toBe(2);
    expect(body.name).toBeTruthy();
    expect(body.status).toBe('available');


//expect(body[0].status).toBe('available');
//expect(body[0].id).toBeDefined();
//expect(body[0].name).toBeTruthy();
});

