// Model or actual PW test case how it is used in modern days
import { test, expect } from "@playwright/test";

test('Verify the TheTestingAcademy works', async({page})=> {

    await page.goto("https://sdet.live"); 
});

// goto function is returning promise as can seen inhover over message below so we will use await :-)
// (method) Page.goto(url: string, options?: {
//  referer?: string | undefined;
//  signal?: AbortSignal | undefined;
//  timeout?: number | undefined;
//  waitUntil?: "load" | "domcontentloaded" | "networkidle" | "commit" | undefined;
// } | undefined): Promise<Response | null>

// Returns the main resource response. In case of multiple redirects, the navigation will resolve with the first non-redirect response.

// The method will throw an error if:

// there's an SSL error (e.g. in case of self-signed certificates).
// target URL is invalid.
// the timeout is exceeded during navigation.
// the remote server does not respond or is unreachable.
// the main resource failed to load.

// The method will not throw an error when any valid HTTP status code is returned by the remote server, including 404 "Not Found" and 500 "Internal Server Error". The status code for such responses can be retrieved by calling response.status().

// NOTE The method either throws an error or returns a main resource response. The only exceptions are navigation to about:blank or navigation to the same URL with a different hash, which would succeed and return null.

// NOTE Headless mode doesn't support navigation to a PDF document. See the upstream issue.

// @param url
// URL to navigate page to. The url should include scheme, e.g. https://. When a baseURL via the context options was provided and the passed URL is a path, it gets merged via the new URL() constructor.

// @param options
