import { test, expect } from '../fixtures/baseTest';

test.describe('Swag Labs Shopping Flow', () => {
    let desiredItems: string[];

    test('User should be able to purchase T-Shirts and clear the cart', async ({ sauceDemoHomePage, swagLabsPage, kartPage }) => {
        
        await test.step('User is on the home page and logs in', async () => {
            await sauceDemoHomePage.goto();
            await sauceDemoHomePage.userLogin('standard_user', 'secret_sauce');
            const title = await swagLabsPage.getTitle();
            expect(title).toBe('Swag Labs');
        });

        await test.step('Search for products and adds them to the shopping cart', async () => {
            desiredItems = await swagLabsPage.findDesiredItems();
            await swagLabsPage.addItemsToKart();
            await swagLabsPage.clickShoppingKart();
        });

        await test.step('Review items in the cart, clear it and logout', async () => {
            const addedItems = await kartPage.getKartItems();
            expect(addedItems).toEqual(desiredItems);
            await kartPage.removeItemsFromKart();
            
            const isCartEmpty = await kartPage.emptyKart();
            expect(isCartEmpty).toBe(true);
            await kartPage.logUserOut();
        });
    });
});