import {test, expect} from '@playwright/test';

test('upload single files', async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/upload");

    await page.setInputFiles("[id='file-upload']", "tests/altersDialogs.spec.js");
    await page.locator("[id='file-submit']").click();



    await page.waitForTimeout(4000);


});

test.only('upload multiple files', async ({page}) => {

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");
    await page.locator("[name='filesToUpload']").setInputFiles([
        "tests/altersDialogs.spec.js",
        "tests/datePicker.spec.js",
        "tests/mouseClicks.spec.js"
    ]);

    await page.waitForTimeout(3000);

    await expect(page.locator("#fileList li:nth-child(1)")).toHaveText("altersDialogs.spec.js");
    await expect(page.locator("#fileList li:nth-child(2)")).toHaveText("datePicker.spec.js");
    await expect(page.locator("#fileList li:nth-child(3)")).toHaveText("mouseClicks.spec.js");

    // Removing files
    await page.locator("[name='filesToUpload']").setInputFiles([]);
    await expect(page.locator("#fileList li")).toHaveText("No Files Selected");
    
    await page.waitForTimeout(4000);
});