import {test, expect} from '@playwright/test';

test('Locators', async ({page})=> {

    await page.goto('https://demoblaze.com/');
    //await page.locator('id=login2').click();
    await page.click('#login2');
    //await page.locator('#loginusername').fill('testuser');
    await page.fill('#loginusername', 'test');
    await page.fill(('input[id="loginpassword"]'), 'test');
    await page.click('//button[text()="Log in"]');
    const logoutLink = await page.locator('//a[text()="Log out"]')
    await expect(logoutLink).toBeVisible();
    await page.close();

})