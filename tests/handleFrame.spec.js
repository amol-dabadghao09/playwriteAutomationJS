import {test, expect} from '@playwright/test';

test('handle frames', async ({page}) => {


    await page.goto("https://ui.vision/demo/webtest/frames/");

    await page.waitForTimeout(2000);
    const allFrames = await page.frames();
    console.log("Total frames in the page: " + allFrames.length);

    // using name or url
    //const frame1 = await page.frame({name:'frame_1'});        // if name is available
    const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
    //await frame1.locator("//input[@name='mytext1']").fill("Frame 1 text");
    await frame1.fill("//input[@name='mytext1']", "input text for Frame 1");

    await page.frameLocator("//frame[@src='frame_2.html']").locator("//input[@name='mytext2']").fill("input text for Frame 2");

    
    const frame3 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'});
    await frame3.locator("//input[@name='mytext3']").fill("input text for Frame 3");
    
    // nested frames
    const childFrames = await frame3.childFrames();
    console.log("Total child frames in frame 3: " + childFrames.length);
    await childFrames[0].locator("//div[@class='ulDsOb']//span[text()='Hi, I am the UI.Vision IDE']").click();
    


    
    
    await page.waitForTimeout(2000);



});