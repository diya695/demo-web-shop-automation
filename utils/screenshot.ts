import { Page, test } from '@playwright/test';

/** Takes a full-page screenshot and attaches it to the current test (shows in Allure + HTML report). */
export async function snap(page: Page, name: string): Promise<void> {
  const body = await page.screenshot({ fullPage: true });
  await test.info().attach(name, { body, contentType: 'image/png' });
}
