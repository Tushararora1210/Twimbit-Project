
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 10 * 60 * 1000,
  workers: 1,
  reporter: 'list',
  use: {
    browserName: 'chromium',
    headless: true
  }
});
