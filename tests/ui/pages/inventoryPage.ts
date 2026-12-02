import { Locator, Page } from '@playwright/test';

export default class InventoryPage {
    readonly page: Page;
    readonly hamburgerMenu: Locator;
    readonly pageHeader: Locator;
    readonly cartIcon: Locator;
    readonly sortDropdown: Locator;
    readonly products: Locator;

    CSS_hamburgerMenu = '#react-burger-menu-btn';
    CSS_pageHeader = 'div.app_logo';
    CSS_cartIcon = 'a.shopping_cart_link';
    CSS_sortDropdown = 'select.product_sort_container';
    CSS_products = '.inventory_item';

    constructor(page: Page) {
        this.page = page;
        this.hamburgerMenu = page.locator(this.CSS_hamburgerMenu);
        this.pageHeader = page.locator(this.CSS_pageHeader);
        this.cartIcon = page.locator(this.CSS_cartIcon);
        this.sortDropdown = page.locator(this.CSS_sortDropdown);
        this.products = page.locator(this.CSS_products);
    }
}
