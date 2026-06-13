import {test,expect} from '@playwright/test';

test('handle date picker', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    await page.locator("//input[@id='datepicker']").fill("12/31/2025");

    //date picker
    await page.locator("//input[@id='txtDate']").click();
    const year = "2015";
    const month = "Jan";
    const date = "9";
    
    await page.waitForTimeout(2000);
    await page.locator("//select[@class='ui-datepicker-month']").selectOption(month);
    await page.locator("//select[@class='ui-datepicker-year']").selectOption(year);
    
    const allDates = await page.$$("//a[@class='ui-state-default']");
    for(const dt of allDates) {
        if(await dt.textContent() === date) {
            await dt.click();
            break;
        }
    }
    
    
    
    await page.waitForTimeout(5000);
});