import { defineConfig, devices } from '@playwright/test';
import { environment } from './src/config/environment.config';
import path from 'path';

const authFile = path.resolve(__dirname, 'playwright/.auth/user.json');

const hasAuthCredentials = Boolean(
  environment.TEST_USERNAME && environment.TEST_PASSWORD,
);

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 8 : undefined,

  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },

  outputDir: 'test-results',

  reporter: [
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: false,
      },
    ],
    [
      'junit',
      {
        outputFile: 'test-results/results.xml',
      },
    ],
  ],

  use: {
    baseURL: environment.UI_BASE_URL,
    headless: environment.headless,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },

  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
    },
    {
      name: 'chromium',
      testMatch: /tests\/(ui|integration|e2e|regression)\/.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: hasAuthCredentials ? authFile : undefined,
      },
      dependencies: hasAuthCredentials ? ['setup'] : [],
    },
    {
      name: 'api',
      testMatch: /tests\/(api|mockAPI)\/.*\.spec\.ts/,
      use: {
        baseURL: environment.API_BASE_URL,
      },
    },
    // {
    //   name: 'firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //   },
    // },
    // {
    //   name: 'webkit',
    //   use: {
    //     ...devices['Desktop Safari'],
    //   },
    // },
  ],
});
