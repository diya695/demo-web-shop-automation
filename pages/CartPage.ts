import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly terms: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.terms = page.locator('#termsofservice');
    this.checkoutButton = page.locator('#checkout');
  }

  async open(): Promise<void> {
    await this.goto('/cart');
  }

  row(productName: string): Locator {
    return this.page.locator('tr.cart-item-row').filter({ hasText: productName });
  }

  quantityOf(productName: string): Locator {
    return this.row(productName).locator('input.qty-input');
  }

  async agreeAndCheckout(): Promise<void> {
    await this.terms.check();
    await this.checkoutButton.click();
  }
}
