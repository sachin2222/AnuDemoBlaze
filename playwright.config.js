const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30 * 1000, // 30 seconds per test
  expect: {
    timeout: 30000 // 5 seconds for expect assertions
  },
  reporter: 'html',
  use: {
    headless: false, // run tests in headless mode
    browserName: 'chromium', // use Firefox browser
    screenshot:'on',
    trace:'on',
  
  }
  
});
