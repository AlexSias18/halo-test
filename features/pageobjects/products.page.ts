import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class ProductsPage extends Page {
    /**
     * define selectors using getter methods
     */
    public get productsTitle () {
        return $('//*[@id="header_container"]/div[2]/span');
    }

    public get cartItems () {
        return $('//*[@id="shopping_cart_container"]/a/span');
    }

    public get cartBtn () {
        return $('//*[@id="shopping_cart_container"]/a');
    }

    public btnAddToCartDynamic(productName: string) {
        return $(`//div[text()="${productName}"]/ancestor::div[@class="inventory_item"]//button`);
    }

    public async getProductPrice(productName: string) {
        const priceElement = $(`//div[text()="${productName}"]/ancestor::div[@class="inventory_item"]//div[@class="inventory_item_price"]`);
        return priceElement.getText();
    }

    public async openCart () {
        await this.cartBtn.click();
    }
}

export default new ProductsPage();
