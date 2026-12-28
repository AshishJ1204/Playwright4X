import { test, expect} from '@playwright/test';

test('Verify the page loaded', async({page})=>{

       await page.goto(
            "https://app.thetestingacademy.com/playwright/multiple_element_filter",
    {
               timeout: 9500,
               waitUntil:'load',
               referer : 'https://google.com'
            }
        )




});


// Please refer below:
// (method) Page.goto(url: string, options?: {
//     referer?: string | undefined;
//     signal?: AbortSignal | undefined;
//     timeout?: number | undefined;
//     waitUntil?: "load" | "domcontentloaded" | "networkidle" | "commit" | undefined;
// } | undefined): Promise<Response | null>
// Returns the main resource response. In case of multiple redirects, the navigation will
// resolve with the first non-redirect response.