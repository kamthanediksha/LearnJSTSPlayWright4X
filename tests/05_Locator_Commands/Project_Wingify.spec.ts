// Task - https://wingify.com/free-trial/ - enter username,password, click submit.
// Capture the error message and verify.

import {test, expect} from '@playwright/test'

test ('Verify the error message on free trial page', async({page})=> {

    await page.goto("https://wingify.com/free-trial/");

    let userInput = page.locator("#free-trial-step1-email");
    await userInput.fill("abc@gmail.com");

    let userCheckbox1 = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox"); 
    await userCheckbox1.check();

    await page.waitForTimeout(2000);

    let userCheckbox2 = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox");
    await userCheckbox2.check();

    let createFreeTrialButton = page.locator("#page-su-submit");
    await createFreeTrialButton.click();

    await page.waitForTimeout(2000);

})