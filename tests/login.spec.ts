import { test, expect } from '@playwright/test';
import { SauceDemoHomePage } from '../pages/SauceDemoHomePage'; 

test('debería cargar la página y permitir escribir credenciales', async ({ page }) => {
  const sauceDemoHomePage = new SauceDemoHomePage(page);
  await sauceDemoHomePage.goto();
  await sauceDemoHomePage.userLogin('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/.*inventory/);
});