import {test, expect} from '@playwright/test';

test('handle dropDown', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    //await page.locator("#country").selectOption("India");
    //await page.locator("#country").selectOption({label: "India"});
    //await page.locator("#country").selectOption({value: "uk"});
    //await page.locator("#country").selectOption({index: 3});
    await page.selectOption("#country", "India");

    //const allDropdownOptions = await page.locator("#country option");
    //await expect(allDropdownOptions).toHaveCount(10);

    const allDropdownOptions = await page.$$("#country option");
    console.log("Total options in dropdown ===========> " + allDropdownOptions.length);
    await expect(allDropdownOptions).toHaveLength(10);
    await expect(allDropdownOptions.length).toBe(10);

    const content = await page.locator("#country").textContent();
    await expect(content).toContain("India");
    await expect(content.includes("India")).toBeTruthy();

    let status = false;
    for(const option of allDropdownOptions){
        const optionText = await option.textContent();
        console.log(optionText);
        if(optionText.includes("India")){
            status = true;
            break;
        }
    }
    expect(status).toBeTruthy();
    



    await page.waitForTimeout(3000);


});
