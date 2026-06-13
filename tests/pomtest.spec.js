import {test, expect} from '@playwright/test';
import { LoginPage } from './Pages/LoginPage';
import { HomePage } from './Pages/HomePage';
import { CartPage } from './Pages/CartPage';

test('pomTest', async ({page}) => {

    const loginPage =  new LoginPage(page);

    //Login
    await loginPage.gotoLoginPage();
    await loginPage.login('amoldba', 'pass1234');

    //Home
    const homePage =  new HomePage(page);
    await homePage.addProductToCart('Samsung galaxy s6');
    await homePage.goToCart();

    //Cart
    const cartPage = new CartPage(page);
    expect(await cartPage.checkProductInCart('Samsung galaxy s6')).toBe(true);

});