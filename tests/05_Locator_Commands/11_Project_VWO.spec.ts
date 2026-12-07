// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.

import {test , expect, Locator} from '@playwright/test';

test('Verify the error message', async({page})=>{

    await page.goto("https://app.wingify.com/#/login");

let userInput:Locator =await page.locator("#login-username");
await userInput.fill("abc@gmail.com");

let passwordInput:Locator= await page.locator("#login-password") ;
await passwordInput.fill("123");

let submitButton:Locator = await page.locator("#js-login-btn");
await submitButton.click();

await page.waitForTimeout(3000);

let errorElement:Locator = page.locator("#js-notification-box-msg") ;
let errot_txt_message = await errorElement.innerText();
console.log("Error message is : "+errot_txt_message);


//Assertion - Verify
//await expect(errorElement).tocontainText("Your email, password, IP address or location did not match");


} );