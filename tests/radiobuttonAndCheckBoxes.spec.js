import {test, expect} from '@playwright/test';
import { link } from 'fs';

test('handle Radiobutton', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    await page.locator("#male").check();
    await expect(page.locator("#male")).toBeChecked();

    await page.locator("#sunday").check();
    await expect(page.locator("#sunday")).toBeChecked();
    
    expect(await page.locator("#sunday").isChecked()).toBeTruthy();
    expect(await page.locator("#monday").isChecked()).toBeFalsy();

    const allCheckboxesLocators = ["#sunday", "#monday", "#tuesday", "#wednesday", "#thursday", "#friday", "#saturday"];

    for(const checkBox of allCheckboxesLocators){
        await page.locator(checkBox).check();
        expect (await page.locator(checkBox).isChecked()).toBeTruthy();
    }

    for(const checkBox of allCheckboxesLocators){
        if(await page.locator(checkBox).isChecked()){
            await page.locator(checkBox).uncheck();
            expect (await page.locator(checkBox).isChecked()).toBeFalsy();
        }
    }
    

    await page.waitForTimeout(3000);


});
