import {test, expect} from '@playwright/test';

test('auto suggestion dropdown', async ({page}) => {

    await page.goto("https://www.redbus.in/");

    await page.locator("//div[@class='placeHolderContainer___6db2ed']//i[@class='icon___b3f11e icon icon-boarding_point']").click();
    await page.locator("//input[@class='inputField___5f669e']").fill("delhi");

    await page.waitForSelector("//div[@class='listText___4a10b2']/preceding-sibling::div");
    const allAutoSugessions = await page.locator("//div[@class='listText___4a10b2']/preceding-sibling::div");
    const count = await allAutoSugessions.count();
    console.log("Total auto sugessions: " + count);

    const fromCityAutoSugessionHandles = await page.$$("//div[@class='listText___4a10b2']/preceding-sibling::div");
    for(let autoSugession of fromCityAutoSugessionHandles){
        const autoSugessionText = await autoSugession.textContent();
        console.log(autoSugessionText);

        if(autoSugessionText.trim() === "Akshardham Metro Station, Delhi"){
            await autoSugession.click();
            break;
        }
    }
    
    
    
    
    
    await page.waitForTimeout(2000);

});
