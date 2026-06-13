import {test, execpect} from '@playwright/test';

test('page screenshot', async ({page}) => {

    await page.goto("https://automationexercise.com/");
    await page.screenshot({path: 'tests/screenshot/'+`homePage_${Date.now()}.png`});

});

test('full page screenshot', async ({page}) => {

    await page.goto("https://automationexercise.com/");
    await page.screenshot({path: 'tests/screenshot/'+`fullPage_${Date.now()}.png`, fullPage: true});

});

test('element screenshot', async ({page}) => {

    await page.goto("https://automationexercise.com/");
    const logo = await page.locator("//img[@src='/static/images/home/logo.png']");
    await logo.screenshot({path: 'tests/screenshot/'+`logo_${Date.now()}.png`});

    //await page.locator("//img[@src='/static/images/home/logo.png']").screenshot({path: 'tests/screenshot/'+`logo2_${Date.now()}.png`}); 
});