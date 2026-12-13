import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly loginLink: Locator;
  readonly logoutLink: Locator;
  readonly accountLink: Locator;
  readonly searchBox: Locator;
  readonly searchButton: Locator;

  constructor(protected page: Page) {
    this.loginLink = page.locator('a.ico-login');
    this.logoutLink = page.locator('a.ico-logout');
    this.accountLink = page.locator('.header-links a.account');
    this.searchBox = page.locator('#small-searchterms');
    this.searchButton = page.locator('input.search-box-button');
  }

  async goto(path = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async openCategory(name: string): Promise<void> {
    await this.page.locator('ul.top-menu > li > a', { hasText: name }).first().click();
  }

  async search(term: string): Promise<void> {
    await this.searchBox.fill(term);
    await this.searchButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
