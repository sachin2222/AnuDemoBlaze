const { Before, After } = require("@cucumber/cucumber");
const { chromium } = require('playwright');
const { setDefaultTimeout } = require('@cucumber/cucumber');
const fs = require('fs');
setDefaultTimeout(60 * 1000);


Before(async function () {
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});


After(async function ({ result }) {

    if (result.status === 'FAILED') {

        const screenshotPath =
            `reports/screenshots/${Date.now()}.png`;

        await this.page.screenshot({
            path: screenshotPath,
            fullPage: true
        });

        const image = fs.readFileSync(screenshotPath);

        await this.attach(image, 'image/png');
    }

    await this.browser.close();
});