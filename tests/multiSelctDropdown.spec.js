import {test, expect} from '@playwright/test';

test('multi select dropdown', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.selectOption("#colors", ["Yellow", "Blue", "Red"]);

    const allOptions = await page.locator("#colors option");
    await expect(allOptions).toHaveCount(7);

    const allOptionsHandles = await page.$$("#colors option");
    console.log("Total options in multi select dropdown ========> " + allOptionsHandles.length);

    await expect(allOptionsHandles).toHaveLength(7);
    await expect(allOptionsHandles.length).toBe(7);

    const content = await page.locator("#colors").textContent();
    await expect(content).toContain("Yellow");
    await expect(content.includes("Blue")).toBeTruthy();
    await expect(content.includes("Black")).toBeFalsy();
    


    await page.waitForTimeout(3000);

});