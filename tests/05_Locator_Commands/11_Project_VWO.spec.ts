// Task 1- https://app.wingify.com, enter username,password, click submit.
// Capture the error message and verify.

import {test, expect, Locator} from '@playwright/test';

test('Verify the error message in Wingify', async({page}) => {

    await page.goto("https://app.wingify.com/#/login") // navigate to website, her goto method is 
    // returning Promise so we need to place await previous to page.goto
    // CSS Selector -> id -> #value > here we prefix value with # as value of id itself does not work.
    let userInput:Locator = page.locator("#login-username"); // we have assigned this locator to 1 variable
    await userInput.fill("abc@gmail.com"); // fill method returns a promise so will add await b4 userInput
    // await page.pause(); // page.pause() returns as promise so we need to use await

    let passwordInput:Locator = page.locator("#login-password"); // we have assigned this locator to 1 variable
    await passwordInput.fill("123"); // fill method returns a promise so will add await b4 userInput

    let SignInInput:Locator = page.locator("#js-login-btn");
    await SignInInput.click();

    // await page.waitForTimeout(3000); // here instead if you use page.getByRole('') it will work

    let error_element:Locator = await page.locator("#js-notification-box-msg");

    let error_msg_text = await error_element.innerText();
    console.log(error_msg_text);

     await page.waitForTimeout(3000);

    // Assertion - Verify
   // expect(error_element).toContainText("Your email, password, IP address or location did not match");
    // await page.pause(); - this is only used when you want pause and see your execution

});


// (method) Page.pause(): Promise<void>
// Pauses script execution. Playwright will stop executing the script and wait for the user to either 
// press the 'Resume' button in the page overlay or to call playwright.resume() in the DevTools console.
// User can inspect selectors or perform manual steps while paused. Resume will continue running the
// original script from the place it was paused.
// NOTE This method requires Playwright to be started in a headed mode, with a falsy headless option.