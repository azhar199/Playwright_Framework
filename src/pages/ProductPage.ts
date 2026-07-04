import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductLocators } from '../locators/ProductLocators';

export class ProductPage extends BasePage {

    readonly cartIcon: Locator;
    readonly cartBadge: Locator;

    constructor(page: Page) {

        super(page);

        this.cartIcon = page.locator(ProductLocators.cartIcon);
        this.cartBadge = page.locator(ProductLocators.cartBadge);

    }

}