import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { billingAddress } from '../utils/testData';

export class CheckoutPage extends BasePage {
  readonly country: Locator;
  readonly city: Locator;
  readonly address1: Locator;
  readonly zip: Locator;
  readonly phone: Locator;
  readonly billingNext: Locator;
  readonly shipCountry: Locator;
  readonly shipCity: Locator;
  readonly shipAddress1: Locator;
  readonly shipZip: Locator;
  readonly shipPhone: Locator;
  readonly shippingAddressNext: Locator;
  readonly shippingMethodNext: Locator;
  readonly paymentMethodNext: Locator;
  readonly paymentInfoNext: Locator;
  readonly confirmOrder: Locator;
  readonly completedTitle: Locator;
  readonly orderNumber: Locator;
  readonly orderDetailsLink: Locator;

  constructor(page: Page) {
    super(page);
    this.country = page.locator('#BillingNewAddress_CountryId');
    this.city = page.locator('#BillingNewAddress_City');
    this.address1 = page.locator('#BillingNewAddress_Address1');
    this.zip = page.locator('#BillingNewAddress_ZipPostalCode');
    this.phone = page.locator('#BillingNewAddress_PhoneNumber');
    this.billingNext = page.locator('#billing-buttons-container .new-address-next-step-button');
    this.shipCountry = page.locator('#ShippingNewAddress_CountryId');
    this.shipCity = page.locator('#ShippingNewAddress_City');
    this.shipAddress1 = page.locator('#ShippingNewAddress_Address1');
    this.shipZip = page.locator('#ShippingNewAddress_ZipPostalCode');
    this.shipPhone = page.locator('#ShippingNewAddress_PhoneNumber');
    this.shippingAddressNext = page.locator('#shipping-buttons-container .new-address-next-step-button');
    this.shippingMethodNext = page.locator('#shipping-method-buttons-container .shipping-method-next-step-button');
    this.paymentMethodNext = page.locator('#payment-method-buttons-container .payment-method-next-step-button');
    this.paymentInfoNext = page.locator('#payment-info-buttons-container .payment-info-next-step-button');
    this.confirmOrder = page.locator('#confirm-order-buttons-container .confirm-order-next-step-button');
    this.completedTitle = page.locator('.order-completed .title');
    this.orderNumber = page.locator('.order-completed .details li').first();
    this.orderDetailsLink = page.locator('.order-completed .details a');
  }

  /** Billing -> (shipping address, if shown) -> shipping method -> payment -> confirm. */
  async placeOrder(addr = billingAddress): Promise<void> {
    await expect(this.city).toBeVisible();
    await this.country.selectOption({ label: addr.country });
    await this.city.fill(addr.city);
    await this.address1.fill(addr.address1);
    await this.zip.fill(addr.zip);
    await this.phone.fill(addr.phone);
    await this.billingNext.click();

    // Next step is either "Shipping address" or directly "Shipping method"
    await this.shippingAddressNext.or(this.shippingMethodNext).first()
      .waitFor({ state: 'visible', timeout: 20_000 });

    if (await this.shippingAddressNext.isVisible()) {
      if (await this.shipCity.isVisible()) {   // new-address form shown
        await this.shipCountry.selectOption({ label: addr.country });
        await this.shipCity.fill(addr.city);
        await this.shipAddress1.fill(addr.address1);
        await this.shipZip.fill(addr.zip);
        await this.shipPhone.fill(addr.phone);
      }
      await this.shippingAddressNext.click();
    }

    await this.shippingMethodNext.click();
    await this.paymentMethodNext.click();
    await this.paymentInfoNext.click();
    await this.confirmOrder.click();
  }
}