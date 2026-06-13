import {test, expect} from '@playwright/test';

test('Assertions Example', async ({page}) => { 

    await page.goto("https://demo.nopcommerce.com/register");

    await expect(page).toHaveURL("https://demo.nopcommerce.com/register");
    await expect(page).toHaveTitle("nopCommerce demo store. Register");

    const logoEelement = await page.locator(".header-logo");
    await expect(logoEelement).toBeVisible();

    const serachBox = await page.locator("#small-searchterms");
    await expect(serachBox).toBeEnabled();

    await page.locator("#gender-male").check();
    await expect(page.locator("#gender-male")).toBeChecked();

    await expect(page.locator("#NewsLetterSubscriptions_0__IsActive")).toBeChecked();

    await expect(page.locator("#register-button")).toHaveAttribute("type", "submit");
    await expect(page.locator("#register-button")).toHaveCSS("color", "rgb(255, 255, 255)");

    await expect(page.locator("#register-button")).toHaveText("Register");
    await expect(page.locator("#register-button")).toContainText("Regi");

    await page.locator("#Email").fill("amol@abc.com");
    await expect(page.locator("#Email")).toHaveValue("amol@abc.com");

    const allInputBox = await page.locator("//input[@type='text']");
    await expect(allInputBox).toHaveCount(4);


})