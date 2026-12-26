import {test, expect} from '@playwright/test';

test('test_1', async ({page}) => {

    console.log("Test 1 executed");
});

test.fixme('test_2', async ({page}) => {

    console.log("Test 2 executed");
});

test('test_3', async ({page, browserName}) => {
    if (browserName === 'chromium') {
        test.skip();
    }
    console.log("Test 3 executed");
});

/*
test.fail('test_4', async ({page}) => {

    console.log("Test 4 executed");
});
*/

test('test_5', async ({page}) => {
    
    test.fail();
    console.log("Test 5 executed");
    expect(1).toBe(2);
});

test('test_6', async ({page, browserName}) => {

    if(browserName === 'firefox') {
        test.fail();
    }
    console.log("Test 6 executed");
});

test('test_7', async ({page}) => {

    // test.slow();
    // test.setTimeout(90000);
    await page.goto('https://automationexercise.com/');
    console.log("Test 7 executed");
});                                     

// test.only can be used to run only this test
// test.skip can be used to skip this test
// test.fixme can be used to mark this test as 'to be fixed later'
// test.fail can be used to mark this test as 'expected to fail'
// test.slow can be used to mark this test as 'slow test' and increase its timeout, will make it triple the default timeout
