import {test , expect} from '@playwright/test';

test.describe('Login scenario of TTA Cart', () => {

    test('Login with valid credentials', async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    });

    test('Login with invalid credentials', async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    });

      test.fixme('1checkout with PayPal', async ({ page }) => {
        // never executes
    });
    test.skip('checkout with PayPal', async ({ page }) => {
        // never executes
    });

});