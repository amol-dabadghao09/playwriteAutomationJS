import { test, expect } from '@playwright/test';

test('Home Page', async ({page})=>{
    await page.goto('https://www.amazon.in/');
    const pageTitle = await page.title();
    console.log(await pageTitle);

    const pageUrl = await page.url();
    console.log(await pageUrl);

    await expect(page).toHaveTitle(pageTitle);
    await page.close();
})