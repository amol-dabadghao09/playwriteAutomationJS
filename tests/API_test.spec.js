import {test, expect} from '@playwright/test';

var userid;

test.describe.serial('API Testing', () => {

test('Get user or GET request', async ({request}) => {
    const response = await request.get("https://reqres.in/api/users?page=2", {
        headers: {
            "x-api-key": "reqres_e31ebbed1fc34bf8af7766ca91847cce"  // Replace with your actual API key
        }
    });
   console.log(await response.json());
   expect(response.status()).toBe(200);
});

test('Create user or POST request', async ({request}) => {

   const response = await request.post("https://reqres.in/api/users", {
        headers: {
            "x-api-key": "reqres_e31ebbed1fc34bf8af7766ca91847cce"  // Replace with your actual API key
        },
        data: {
            "name": "Amd john",
            "job": "Developer"
        }
    });

    console.log(await response.json());
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('id');
    expect(responseBody).toHaveProperty('createdAt');
    expect(responseBody.name).toBe("Amd john");
    expect(responseBody.job).toBe("Developer");
    userid = responseBody.id
});

test('Update user or PUT request', async ({request}) => {

    const response = await request.put(`https://reqres.in/api/users/${userid}`, {
        headers: {
            "x-api-key": "reqres_e31ebbed1fc34bf8af7766ca91847cce"  // Replace with your actual API key
        },
        data: {
            "name": "Amd john",
            "job": "Developer AI"
        }
    });

    console.log(await response.json());
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('updatedAt');
    expect(responseBody.name).toBe("Amd john");
    expect(responseBody.job).toBe("Developer AI");

});

test('Delete user or DELETE request', async ({request}) => {

    const response = await request.delete(`https://reqres.in/api/users/${userid}`, {
        headers: {
            "x-api-key": "reqres_e31ebbed1fc34bf8af7766ca91847cce"  // Replace with your actual API key
        }
    });
    expect(response.status()).toBe(204);

});
});