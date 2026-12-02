import { Locator, Page } from '@playwright/test';
import inventoryPage from './inventoryPage';

export default class LoginPage {
    readonly page: Page;
    readonly pageHeader: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly acceptedUsers: Locator;

    CSS_pageHeader = 'div.login_logo';
    CSS_usernameInput = 'input#user-name';
    CSS_passwordInput = 'input#password';
    CSS_loginButton = 'input#login-button';
    CSS_acceptedUsers = '#login_credentials';

    async getAcceptedUsers(page: Page): Promise<string[]> {
        const credentialsText = await page.locator(this.CSS_acceptedUsers).innerText();
        const users = credentialsText.split('\n')
            .map((line) => line.trim())
            .filter((line) => line && !line.startsWith('Accepted usernames'));

        return users;
    }

    constructor(page: Page) {
        this.page = page;
        this.pageHeader = page.locator(this.CSS_pageHeader);
        this.usernameInput = page.locator(this.CSS_usernameInput);
        this.passwordInput = page.locator(this.CSS_passwordInput);
        this.loginButton = page.locator(this.CSS_loginButton);
        this.acceptedUsers = page.locator(this.CSS_acceptedUsers);
    }

    async login(username: string, password: string): Promise<inventoryPage> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

        return new inventoryPage(this.page);
    }

}
