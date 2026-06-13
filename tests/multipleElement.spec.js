import { test, expect } from '@playwright/test';

test('Multiple Elements', async ({ page }) => {
    await page.goto('https://demoblaze.com/');
    await page.waitForSelector('a');
    const allLinks = await page.$$('a');
    console.log("Total Number of links are: " + allLinks.length);

    for (const link of allLinks) {
        const links = await link.textContent();
        console.log(links);
    }

    await page.waitForSelector('//div[@id="tbodyid"]//div//h4//a');
    const allProducts = await page.$$('//div[@id="tbodyid"]//div//h4//a');
    console.log("Total Number of Products are: " + allProducts.length);

    for (const product of allProducts) {
        const products = await product.textContent();
        console.log(products);
    }
    await page.close();
});