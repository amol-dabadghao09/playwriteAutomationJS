import {test, expect} from '@playwright/test';

test('mouse double click actions', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    const clickButton = await page.locator("//button[text()='Copy Text']");

    clickButton.dblclick();
    const f2box = await page.locator("//input[@id='field2']");
    expect(f2box).toHaveValue("Hello World!");

    await page.waitForTimeout(4000);

});