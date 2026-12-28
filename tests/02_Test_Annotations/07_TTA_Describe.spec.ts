//Describe is used to wrap/group your TC's e.g. 1 Login TC's in one group.Line no 7 (Valid Credentials)
// and line no 11 (Invalid Password) TC's were written initially,to group them in same group 
// test.describe was used to wrap them in one TC, and fixme and skip also were warppped in it.
import {test, expect } from "@playwright/test";

test.describe('Login scenario for TTA cart', () => { // here in this we will use () => 

test('Valid Credentials', async({page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/");
});

test('Invalid Password', async({page}) => {
     page.goto("https://app.thetestingacademy.com/playwright/")
});

test.fixme('1checkout with PayPal', async ({ page }) => {
        // never executes
    });
    test.skip('checkout with PayPal', async ({ page }) => {
        // never executes
    });

});
