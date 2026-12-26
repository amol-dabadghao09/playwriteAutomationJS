import {test, expect} from '@playwright/test';

test.skip('alerts or dialogs handling', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    await page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('alert');
        console.log("Dialog message: " + dialog.message());
        expect(dialog.message()).toContain("I am an alert box!");
        dialog.accept();

    });
});

    //await page.locator("//button[text()='Simple Alert']").click();
    //await page.waitForTimeout(3000);
    
test.skip('confirmation alert handling', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('confirm');
        console.log("Dialog message: " + dialog.message());
        expect(dialog.message()).toContain("Press a button!");
        //dialog.dismiss();
        dialog.accept();

    });
    
    //await page.locator("//button[text()='Confirmation Alert']").click();
    //await expect(page.locator("//p[@id='confirmBtn']")).toHaveText("You pressed OK!");

    //await page.waitForTimeout(3000);
});



test('prompt alert handling', async ({page}) => {
        

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.on('dialog', async dialog => {

        expect(dialog.type()).toContain('prompt');
        console.log("Dialog message: " + dialog.message());
        expect(dialog.message()).toContain("Please enter your name:");
        expect(dialog.defaultValue()).toContain("Harry Potter");
        dialog.accept("Playwright User");
    });

    await page.locator("//button[text()='Prompt Alert']").click();
    await expect(page.locator("//p[@id='demo']")).toContainText("Playwright User");
        
        
    await page.waitForTimeout(3000);

});
