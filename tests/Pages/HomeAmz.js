export class HomeAmz {

    constructor(page) {
        this.page = page;
        this.serchProductInput = page.locator('//input[@id="twotabsearchtextbox"]');
        this.searchButton = page.locator('//input[@id="nav-search-submit-button"]');
        this.selectProduct = page.$$('//div[@class="a-section a-spacing-small a-spacing-top-small"]//a//h2//span');
    }

    async goToHomePage() {
        await this.page.goto('https://www.amazon.in/');
    }

    async searchProduct(productName) {
        await this.serchProductInput.fill(productName);
        await this.searchButton.click();
    }
    async selectSearchedProduct(productName) {
        const products = await this.selectProduct;
        for(const product of products) {
            if(productName === await product.textContent()) {
                await product.click();
                break;
            }
        }
    }
}