import {test ,expect} from '@playwright/test';

test.skip('checkout with paypal', async ({ page }) => {


});
test.only('login as promod', async ({ page }) => {

});
test.fixme('upload 2GB files', async ({ page }) => {

});
test.fail('cart page total show wrong value ', async ({ page }) => {

expect(1).toBe(2);
});
test('checkout with credit card', async ({ page }) => {
    test.slow();
    test.setTimeout(60000);
    page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
});