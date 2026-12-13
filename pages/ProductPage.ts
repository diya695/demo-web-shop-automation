import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly title: Locator;
  readonly quantity: Locator;
  readonly addToCart: Locator;
  readonly successBar: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator('.product-name h1');
    this.quantity = page.locator('.product-essential input.qty-input');
    this.addToCart = page.locator('.product-essential input.add-to-cart-button');
    this.successBar = page.locator('#bar-notification.success');
  }

  async setQuantity(qty: number): Promise<void> {
    await this.quantity.fill(String(qty));
  }

  async addToCartAndWait(): Promise<void> {
    await this.addToCart.click();
    await this.successBar.waitFor({ state: 'visible' });
  }
}
