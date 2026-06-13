import {test, expect} from '@playwright/test';

test('test_1 @sanity', async ({page}) => {

    console.log("Test 1 executed");
});

test('test_2 @sanity', async ({page}) => {

    console.log("Test 2 executed");
});

test('test_3 @reg', async ({page}) => {

    console.log("Test 3 executed");
});

test('test_4 @reg', async ({page}) => {

    console.log("Test 4 executed");
});

test('test_5 @sanity @reg', async ({page}) => {

    console.log("Test 5 executed");
});

// npx playwright test tags.spec.js --project chromium --headed --grep "@sanity"
// npx playwright test tags.spec.js --project chromium --headed --grep "@sanity" --grep-invert "@reg"
// npx playwright test tags.spec.js --project chromium --headed --grep "@sanity|@reg"
// npx playwright test tags.spec.js --project chromium --headed --grep "(?=.*@sanity)(?=.*@reg)"
