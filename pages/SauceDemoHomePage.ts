import { type Locator, type Page, expect } from '@playwright/test';
import { SwagLabsPage } from './SwagLabsPage';

export class SauceDemoHomePage {
    private readonly page: Page;
    private readonly usernameField: Locator;
    private readonly passwordField: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameField = page.locator('#user-name');
        this.passwordField = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }

    /**
     * Method receives 2 params to log in successfully
     * @param username
     * @param password
     * @returns SwagLabsPage instance
     */
    async userLogin(username: string, password: string): Promise<SwagLabsPage> {
        
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.loginButton.click();

        return new SwagLabsPage(this.page);
    }

    async goto() {
        await this.page.goto('/');
    }
}