import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { HomeLocators } from '../locators/HomePagelocator';

export class HomePage extends BasePage {

    readonly productsTitle: Locator;

    constructor(page: Page) {

        super(page);

        this.productsTitle = page.locator(HomeLocators.productsTitle);
    }
        async verifyHomePage() {
    await this.productsTitle.waitFor();


    }

}