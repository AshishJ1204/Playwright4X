// Now a days we are not doing in below manner, we do as stated in Tc04
// fixure i.e. ({page}) what we have in 04_tta-verify.spec.ts has already done part of line 6,7 and 8
import { chromium, Browser, BrowserContext, Page } from "playwright";

async function run() {
        let browser: Browser = await chromium.launch( {headless :false});
        let context: BrowserContext = await browser.newContext();
        let page = await context.newPage();

         await page.goto("https://example.com");
         console.log("Title:", await page.title());

        // Cleanup — reverse order
        await page.close();
        await context.close();
        await browser.close();

    

}

run();


// Browser launched
// Context created
// Page opened
// Title: Example Domain