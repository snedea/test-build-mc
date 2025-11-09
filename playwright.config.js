const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/*e2e.test.js',
  timeout: 30000,
  use: {
    baseURL: 'http://localhost:8080',
    headless: true
  },
  webServer: {
    command: 'npx http-server -p 8080 -s',
    url: 'http://localhost:8080',
    timeout: 120000,
    reuseExistingServer: !process.env.CI
  }
});
