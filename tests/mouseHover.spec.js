import {test, expect} from '@playwright/test';

test('mouse hover actions', async ({page}) => {

    await page.goto("https://www.amazon.in/");
    await page.waitForSelector("//span[contains(text(),'Account & Lists')]");

    const accountAndList = await page.locator("//span[contains(text(),'Account & Lists')]");
    const yourAccount = await page.locator("//span[contains(text(),'Your Account')]");

    await accountAndList.hover();
    await yourAccount.hover();


    await page.waitForTimeout(4000);

});