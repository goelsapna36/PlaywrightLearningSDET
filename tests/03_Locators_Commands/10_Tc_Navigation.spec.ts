import {test, expect} from '@playwright/test';

test('verfiy the page loading', async ({page}) => {
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/', {
        timeout: 10000,
        waitUntil: 'load',
        referer: 'https://app.thetestingacademy.com/playwright/ttacart/'
    });
});