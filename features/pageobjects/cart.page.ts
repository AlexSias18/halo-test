import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for the cart page
 */
class CartPage extends Page {
    public get cartTitle () {
        return $('.subheader');
    }

    public get firstCartItemName () {
        return $('.inventory_item_name');
    }

    public get firstCartItemPrice () {
        return $('.inventory_item_price');
    }

    public btnRemoveProductDynamic(productName: string) {
        return $(`//div[text()="${productName}"]/ancestor::div[@class="cart_item"]//button`);
    }
}

export default new CartPage();