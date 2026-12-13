import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SearchResultsPage extends BasePage {
  readonly resultTitles: Locator;

  constructor(page: Page) {
    super(page);
    this.resultTitles = page.locator('.search-results .product-item .product-title a');
  }

  async openProduct(name: string): Promise<void> {
    await this.resultTitles.filter({ hasText: name }).first().click();
  }
}
