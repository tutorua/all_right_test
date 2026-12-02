import { Page, Locator, TestInfo } from '@playwright/test';

// Take page screenshot
//    await takeAndAttachScreenshot(page, testInfo, 'homepage');
// Take element screenshot
//    await takeAndAttachScreenshot(headerElements.cartCount, testInfo, 'cart-count');
// Take full page screenshot
//    await takeAndAttachScreenshot(page, testInfo, 'full-page', { fullPage: true });


export async function takeAndAttachScreenshot(
        pageOrLocator: Page | Locator,
        testInfo: TestInfo,
        screenshotName: string,
        options?: { fullPage?: boolean; delay?: number }
    ) {
    const delayMs = options?.delay ?? 0;
    if (delayMs > 0) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
    }

    const screenshotPath = testInfo.outputPath(screenshotName);
    const screenshotBuffer = await pageOrLocator.screenshot({
        path: screenshotPath,
        fullPage: options?.fullPage ?? false
    });

    await testInfo.attach(screenshotName, {
        body: screenshotBuffer,
        contentType: 'image/png',
    });
}
