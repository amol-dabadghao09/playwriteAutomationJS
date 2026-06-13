import {test, expect} from '@playwright/test';

test('record video test', async ({page}) => {

    await page.goto("https://automationexercise.com/login");
    await page.locator("//input[@type='email' and @data-qa='login-email']").fill("amol.dabadghao09@gmail.com");
    await page.locator("//input[@type='password' and @data-qa='login-password']").fill("Amol@0099");
    await page.locator("//button[text()='Login']").click();

    await expect(page.locator("//a[text()=' Logout']")).toContainText("Logout");
    
});