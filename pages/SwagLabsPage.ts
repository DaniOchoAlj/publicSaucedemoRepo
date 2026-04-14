import { type Locator, type Page } from '@playwright/test';
import { KartPage } from './KartPage';

export class SwagLabsPage {
    private readonly page: Page;
    private readonly appLogoTitle: Locator;
    private readonly tShirts: Locator;
    private readonly itemsAddButtons: Locator;
    private readonly goToCart: Locator;

    constructor(page: Page) {
        this.page = page;
        this.appLogoTitle = page.locator('div.app_logo');
        this.tShirts = page.locator("//div[contains(text(),'T-Shirt')]");
        this.itemsAddButtons = page.locator("button[id*='t-shirt']");
        this.goToCart = page.locator('#shopping_cart_container');
    }

    /**
     * Method scans homepage's user logged in
     * @returns Page's title text
     */
    async getTitle(): Promise<string> {
        return await this.appLogoTitle.innerText();
    }

    /**
     * Searches elements according to the 'T-Shirt' criteria
     * @returns list of found elements text
     */
    async findDesiredItems(): Promise<string[]> {
        return await this.tShirts.allTextContents();
    }

    /**
     * Adds to the shopping cart, all the found items
     */
    async addItemsToKart(): Promise<void> {
        const buttons = await this.itemsAddButtons.all();
        
        // Iteramos para hacer clic en cada uno
        for (const button of buttons) {
            await button.click();
        }
    }

    /**
     * Clicks on the shopping cart icon
     * @returns shopping cart page
     */
    async clickShoppingKart(): Promise<KartPage> {
        await this.goToCart.click();
        return new KartPage(this.page);
    }
}