import {test, expect} from '@playwright/test';

test('drag and drop actions', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    const dragableEle = await page.locator("//p[text()='Drag me to my target']");
    const dropHere = await page.locator("//p[text()='Drop here']");

    //aproach 1
    /*
    await dragableEle.hover();
    await page.mouse.down();
    await dropHere.hover();
    await page.mouse.up();
    */

    //approach 2
    await dragableEle.dragTo(dropHere);
    

    await page.waitForTimeout(5000);

});