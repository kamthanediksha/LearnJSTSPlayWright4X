// Task - https://wingify.com/free-trial/ - enter username,password, click submit.
// Capture the error message and verify.

import {test, expect} from '@playwright/test'

test ('Verify the error message on free trial page', async({page})=> {

    await page.goto("https://wingify.com/free-trial/");

    let userInput = page.locator('//input[@id="free-trial-step1-email"]');
    await userInput.fill("abc");

    let userCheckbox1 = page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
    await userCheckbox1.check();

    //await page.waitForTimeout(2000);

    let userCheckbox2 = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
    await userCheckbox2.check();

    let createFreeTrialButton = page.locator('//button[@data-qa="page-su-submit"]').first();
    await createFreeTrialButton.click();
    
    let errorMessage = page.locator('//div[contains(@class, "invalid-reason")]').first();
    expect(errorMessage).toHaveText("The email address you entered is incorrect.");
   console.log("Error message is : "+ await errorMessage.innerText());
   
   //await page.waitForTimeout(2000);
// await page.pause();
});