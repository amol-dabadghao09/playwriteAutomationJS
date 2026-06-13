import {test, expect} from '@playwright/test';

test('hidden dropdown', async ({page}) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator("//input[@name='username']").fill("Admin");
    await page.locator("//input[@name='password']").fill("admin123");
    await page.locator("//button[@type='submit']").click();

    await page.locator("//*[local-name()='svg']/following-sibling::span[text()='PIM']").click();

    await page.locator("(//div[@class='oxd-input-group oxd-input-field-bottom-space']//div[@class='oxd-select-text--after'])[3]").click();

    await page.waitForSelector("//div[@role='listbox']//div[@role='option']//span");

    const allOptions = await page.$$("//div[@role='listbox']//div[@role='option']//span");

    for(const option of allOptions){
        const jobTitile = await option.textContent();
        console.log(jobTitile);

        if(jobTitile.trim() === "Chief Technical Officer"){
            await option.click();
            break;
        }
    }
    

    await page.waitForTimeout(4000);

});