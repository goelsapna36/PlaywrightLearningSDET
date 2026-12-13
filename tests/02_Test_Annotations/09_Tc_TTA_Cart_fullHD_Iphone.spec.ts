import {test, expect} from '@playwright/test';
test('Tc_TTA_Cart_fullHD_Iphone', async ({ browser }) => {

const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1'

});
const page = await context.newPage();
await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');   
});



