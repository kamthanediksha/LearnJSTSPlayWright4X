import {test, expect} from '@playwright/test';

test('Verify the title of the page', async ({page}) => {
    await page.goto('https://sdet.live/');

});