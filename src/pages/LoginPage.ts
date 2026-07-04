import { Page, Locator } from '@playwright/test';
import { LoginLocators } from '../locators/LoginLocators';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

   
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
    
    super(page);
    this.username = page.locator(LoginLocators.username);
    this.password = page.locator(LoginLocators.password);
    this.loginButton = page.locator(LoginLocators.loginButton);
}

    async login(user: string, pass: string) {
        await this.fill(this.username, user);
        await this.fill(this.password, pass);
        await this.click(this.loginButton);
    }
}