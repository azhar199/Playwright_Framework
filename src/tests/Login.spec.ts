import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import loginData from '../testData/loginData.json';

test('Verify Login', async ({ page }) => {

    await page.goto('/');

    const loginPage = new LoginPage(page);

    await loginPage.login(loginData.username, loginData.password);

    const homePage = new HomePage(page);

    await homePage.verifyHomePage();

    await expect(page).toHaveURL(/inventory/);

    await expect(homePage.productsTitle).toHaveText('Products');

});