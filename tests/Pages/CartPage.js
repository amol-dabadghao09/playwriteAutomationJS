export class CartPage {

    constructor(page) {
        this.page = page;
        this.numberOfProducts = page.$$('//tbody[@id="tbodyid"]/tr/td[2]');
    }

    async checkProductInCart(productName) {
        const productsInCart = await this.numberOfProducts;
        for(const product of productsInCart) {
            if(productName === await product.innerText()) {
                return true;
            break;
            }
        }
    }

}