import { test as base } from '@playwright/test';
import { SauceDemoHomePage } from '../pages/SauceDemoHomePage';
import { SwagLabsPage } from '../pages/SwagLabsPage';
import { KartPage } from '../pages/KartPage';

type MyFixtures = {
    sauceDemoHomePage: SauceDemoHomePage;
    swagLabsPage: SwagLabsPage;
    kartPage: KartPage;
};

export const test = base.extend<MyFixtures>({
    sauceDemoHomePage: async ({ page }, use) => {
        await use(new SauceDemoHomePage(page));
    },
    swagLabsPage: async ({ page }, use) => {
        await use(new SwagLabsPage(page));
    },
    kartPage: async ({ page }, use) => {
        await use(new KartPage(page));
    },
});

export { expect } from '@playwright/test';