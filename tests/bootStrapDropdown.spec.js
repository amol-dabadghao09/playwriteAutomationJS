import {test, expect} from '@playwright/test';

test('bootstrap dropdown', async ({page})=> {

    await page.goto("https://seleniumpractise.blogspot.com/2016/08/bootstrap-dropdown-example-for-selenium.html");
    
    await page.locator("#menu1").click();
    await page.locator(".dropdown-menu li a");
    const dropdownOptions = page.locator(".dropdown-menu li a");
    const count = await dropdownOptions.count();
    console.log("Total options in dropdown: " + count);

    await expect(dropdownOptions).toHaveCount(4);

    const dropdownOptionsHandles = await page.$$(".dropdown-menu li a");

    for(let opt of dropdownOptionsHandles){
        const optionText = await opt.textContent();
        console.log(optionText);
    }

    await page.waitForTimeout(3000);

});