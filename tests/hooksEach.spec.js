import {test, expect} from '@playwright/test';

let page;

test.beforeEach('Login', async ({browser}) => {

    page = await browser.newPage();
    // login before every test
    await page.goto("https://automationexercise.com/login");
    await page.locator("//input[@type='email' and @data-qa='login-email']").fill("amol.dabadghao09@gmail.com");
    await page.locator("//input[@type='password' and @data-qa='login-password']").fill("Amol@0099");
    await page.locator("//button[text()='Login']").click();

});

test.afterEach('Logout', async () => {

    // logout after every test
    await page.waitForSelector("//i[@class='fa fa-lock']");
    await page.locator("//i[@class='fa fa-lock']").click();
});

test('Home page test', async () => {

    const allProducts = await page.$$("//img[@alt='ecommerce website products']");
    expect(allProducts).toHaveLength(40);

    await page.waitForTimeout(3000);
});

test('add to cart test', async () => {

    await page.locator("//img[@alt='ecommerce website products']/following-sibling::p[text()='Sleeveless Dress']/following-sibling::a").click();
    expect(page.locator("//p[text()='Your product has been added to cart.']")).toHaveText("Your product has been added to cart.");
    await page.locator("//button[text()='Continue Shopping']").click();
    
    await page.waitForTimeout(3000);

});