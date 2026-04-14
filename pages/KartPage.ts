import { type Locator, type Page, expect } from '@playwright/test';
import { SauceDemoHomePage } from './SauceDemoHomePage';

export class KartPage {
    private readonly page: Page;
    private readonly hamburgerMenu: Locator;
    private readonly logoutOption: Locator;
    private readonly shoppingCartItems: Locator;
    private readonly removeItemsButtons: Locator;
    private readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.hamburgerMenu = page.locator('#react-burger-menu-btn');
        this.logoutOption = page.locator('#logout_sidebar_link');
        this.shoppingCartItems = page.locator('div.inventory_item_name');
        this.removeItemsButtons = page.locator("button[id*='remove']");
        this.cartBadge = page.locator('span.shopping_cart_badge');
    }

    /**
     * Gets all the items found in the shopping cart page
     * @returns List of all elements added in the shopping cart
     */
    async getKartItems(): Promise<string[]> {
        // En Playwright, esto reemplaza todo el bucle for de Java
        return await this.shoppingCartItems.allTextContents();
    }

    /**
     * Removes all elements in the shopping cart
     */
    async removeItemsFromKart(): Promise<void> {
        let count = await this.removeItemsButtons.count();
        
        while (count > 0) {
            await this.removeItemsButtons.first().click();
            count = await this.removeItemsButtons.count();
        }
    }

    /**
     * @returns True or False if the shopping cart is empty
     */
    async emptyKart(): Promise<boolean> {
        const count = await this.cartBadge.count();
        return count === 0;
    }

    /**
     * Logs user out
     * @returns Homepage instance
     */
    async logUserOut(): Promise<SauceDemoHomePage> {
        await this.hamburgerMenu.click();
        await this.logoutOption.waitFor({ state: 'visible' });
        await this.logoutOption.click();
        return new SauceDemoHomePage(this.page);
    }
}