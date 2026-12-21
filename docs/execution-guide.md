Execution Guide
Local Execution

Install dependencies:

bash
npm ci
npx playwright install


Configure environment variables in .env.

Execute UI Tests
bash
npm run test:ui

Execute API Tests
bash
npm run test:api

Execute Smoke Tests
bash
npm run test:smoke

Execute Regression Tests
bash
npm run test:regression

Browser Execution
bash
npm run test:chromium
npm run test:firefox
npm run test:webkit

Debugging
bash
npm run test:debug

Reports
bash
npm run report:html
npm run test:allure
npm run test:allure:open

Troubleshooting
Check environment configuration.
Verify the application is accessible.
Confirm browser binaries are installed.
Review the Playwright trace for failed tests.
Verify credentials and application-specific selectors.