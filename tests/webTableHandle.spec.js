import {test, expect} from '@playwright/test';

test('handle web table', async ({page}) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    
    const table = page.locator("//table[@id='productTable']");
    
    const columns = await table.locator("thead tr th");
    console.log("Total columns: " + await columns.count());
    
    const rows = await table.locator("tbody tr");
    console.log("Total rows: " + await rows.count());

    expect(await columns.count()).toBe(4);
    expect(await rows.count()).toBe(5);

    // select checkbox for product 'Smartwatch'
    /*
    rows.filter({
        has: page.locator("td", {
            hasText: 'Smartwatch'})
        }).locator("input[type='checkbox']").check();
    */

    // select multiple products by using reusable function
    await selectProduct(rows, page, 'Smartphone');
    await selectProduct(rows, page, 'Tablet');
    await selectProduct(rows, page, 'Wireless Earbuds');

    //print all product details using for loop
    for(let i=0; i< await rows.count(); i++) {
        
        const row = rows.nth(i);
        const tds = row.locator("td");

        for(let j=0; j< await tds.count()-1; j++) {
            console.log(await tds.nth(j).textContent());
        }
    }

    //read the data from all the pages
    const pagination = page.locator(".pagination li a");
    const totalPages = await pagination.count();
    console.log("Total pages: " + totalPages);

    for(let p=0; p< totalPages; p++) {
        if(p>0) {
            await pagination.nth(p).click();
            await page.waitForTimeout(2000);
        }
        for(let i=0; i< await rows.count(); i++) {
        
        const row = rows.nth(i);
        const tds = row.locator("td");

        for(let j=0; j< await tds.count()-1; j++) {
            console.log(await tds.nth(j).textContent());
        }
    }
    }
    
    await page.waitForTimeout(3000);

});

async function selectProduct(rows, page, productName) {
        const matchedRow = rows.filter({
            has: page.locator("td", {
                hasText: productName})
            });
        await matchedRow.locator("input[type='checkbox']").check();
    }
