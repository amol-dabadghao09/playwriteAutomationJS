import {test, expect} from '@playwright/test';

test('keyboard actions', async ({page}) => {


    await page.goto("https://gotranscript.com/text-compare");
    //await page.locator("//textarea[@name='text1']").fill("Hello! Welcome to Playwright automation");
    //await page.type("//textarea[@name='text1']", "Hello! Welcome to Playwright automation");  //dreprecated method
    await page.locator("//textarea[@name='text1']").pressSequentially('Hello! Welcome to Playwright automation');

    await page.keyboard.press('Control+A'); // For Mac use 'Meta'+A, for Windows use 'Control'+A
    await page.keyboard.press('Control+C'); // For Mac use 'Meta'+C, for Windows use 'Control'+C

    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+V'); // For Mac use 'Meta'+V, for Windows use 'Control'+V
    
    
    await page.waitForTimeout(3000);

});