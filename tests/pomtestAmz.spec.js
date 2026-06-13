import {test, expect} from '@playwright/test';
import {HomeAmz} from './Pages/HomeAmz';

test('pomTestAmz', async ({page}) => {
    const homeAmz = new HomeAmz(page);

    homeAmz.gotoHomePage();
    await homeAmz.searchProduct('samsung laptop');
    await homeAmz.selectSearchedProduct('Samsung Galaxy Book2 Pro 360 Intel Evo Platform Core i7 12th Gen 16GB RAM 512GB SSD 15.6" FHD AMOLED Touchscreen 2-in-1 Laptop, Silver, with S Pen');
    
});