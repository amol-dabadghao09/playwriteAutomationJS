export class HomePage {

    constructor(page) {
        this.page = page;
        this.productList = page.$$('.card-title a');
        this.addToCartButton = page.locator('//a[normalize-space()="Add to cart"]');
        this.cart = page.locator('#cartur');
    }

    async addProductToCart(productName) {
        const products = await this.productList;
        for(const product of products) {
            if(productName === await product.innerText()) {
                await product.click();
                break;
            }
        }
        await this.page.on('dialog', async dialog => {
            if(dialog.message() === 'added') {
                await dialog.accept();
            }
    })
        await this.addToCartButton.click();
    }

    async goToCart() {
        await this.cart.click();
    }

}