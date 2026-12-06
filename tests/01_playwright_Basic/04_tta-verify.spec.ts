import {expect, test } from '@playwright/test';
test('Verify the title of the page', async ({ page }) => {
  await page.goto('https://sdet.live');
  const title = await page.title();
  expect(title).toBe('SDET Live');
});