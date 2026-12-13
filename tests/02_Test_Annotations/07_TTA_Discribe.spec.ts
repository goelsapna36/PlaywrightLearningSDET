import {test, expect} from '@playwright/test';

test.describe('TTA Cart', () => {
    test('Navigate to cart page', async ({page}) => {
        
            await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
        });
        test("login with invalid credentials", async ({page}) => {
            await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
        });
    });