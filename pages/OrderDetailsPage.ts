import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class OrderDetailsPage extends BasePage {
  readonly container: Locator;
  readonly orderNumber: Locator;

  constructor(page: Page) {
    super(page);
    this.container = page.locator('.order-details-page');
    this.orderNumber = page.locator('.order-details-page .order-number');
  }
}
