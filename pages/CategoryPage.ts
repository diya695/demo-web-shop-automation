import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CategoryPage extends BasePage {
  constructor(page: Page) { super(page); }

  async openProduct(name: string): Promise<void> {
    await this.page.locator('.product-item .product-title a', { hasText: name }).first().click();
  }
}
