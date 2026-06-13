import {test, expect} from '@playwright/test';

test.beforeAll('Setup before all tests', async ({browser}) => {

    console.log("Setup before all tests executed");
});

test.afterAll('Teardown after all tests', async ({browser}) => {

    console.log("Teardown after all tests executed");
});

test.beforeEach('Setup before each test', async ({page}) => {

    console.log("Setup before each test executed");
});

test.afterEach('Teardown after each test', async ({page}) => {

    console.log("Teardown after each test executed");
});

test.describe('Grouping Tests - Suite 1', () => {

    test('Test1', async ({page}) => {

    console.log("Test1 executed");
    });

    test('Test2', async ({page}) => {
    
    console.log("Test2 executed");
    });
});

test.describe.only('Grouping Tests - Suite 2', () => {
    
    test('Test3', async ({page}) => {

    console.log("Test3 executed");
    });

    test('Test4', async ({page}) => {

    console.log("Test4 executed");
    });
});
