# Beginner End-to-End Usage Guide

## Learning path

```mermaid
flowchart TD
    A[Install Node.js and dependencies] --> B[Configure local environment]
    B --> C[Run quality checks]
    C --> D[Run a focused UI test]
    D --> E{Test passes?}
    E -- Yes --> F[Review report and trace]
    E -- No --> G[Debug and fix the test]
    G --> D
    F --> H[Create branch and open pull request]
    H --> I[Review CI results]
```

## Step 1: Understand the framework

The framework tests web UI behavior, REST APIs, and combined API/UI scenarios with Playwright Test and TypeScript.

## Step 2: Install software

Install Git, Node.js 22 (with npm), and VS Code. From a terminal, verify:

```bash
git --version
node --version
npm --version
```

## Step 3: Fork the repository

Open the original GitHub repository and select **Fork**. The fork belongs to your GitHub account.

## Step 4: Clone your fork

```bash
git clone https://github.com/YOUR_USERNAME/Playwright-POM-framework.git
cd Playwright-POM-framework
git remote add upstream https://github.com/trambakpawar/Playwright-POM-framework.git
```

## Step 5: Open the project

```bash
code .
```

## Step 6: Install dependencies

```bash
npm ci
npx playwright install --with-deps
```

## Step 7: Configure environment

```bash
cp .env.example .env
```

Set `UI_BASE_URL`, `API_BASE_URL`, and UI/API credentials where required. Do not commit `.env`.

## Step 8: Run the existing suite

Run the UI tests that are currently included in this repository:

```bash
npm run test:ui -- --project=chromium
```

## Step 9: Understand the flow

Read `tests/ui/directory.spec.ts`, then `src/fixtures/test.fixture.ts`, `src/pages/directory.page.ts`, and `src/pages/base.page.ts`.

## Step 10: Locate an existing test

Open `tests/ui/login.spec.ts` or `tests/ui/directory.spec.ts` to see the current UI scenarios. API client examples are in `src/api/`; add API scenarios under `tests/api/`.

## Step 11: Understand dependencies

- Login scenarios use `loginPage`.
- Header scenarios use `header`.
- API scenarios can use `usersApi` from the shared fixture.
- Dynamic data comes from `TestDataFactory`.

## Step 12: Update an existing test

Change assertion values or scenario data in the test file. For selector or interaction changes, update the relevant page object, such as `src/pages/login.page.ts` or `src/pages/directory.page.ts`, or a shared component.

## Step 13: Create a new test

Create a `.spec.ts` file under `tests/ui/`; create `tests/api/` or `tests/integration/` when adding those suites. Reuse existing fixtures and page/API classes. Add `@smoke` or `@regression` to the title when grouping is intended.

## Step 14: Run the modified test

```bash
npx playwright test tests/ui/directory.spec.ts --project=chromium
```

## Step 15: Debug failures

```bash
npm run test:debug
```

Review the Allure report and trace output under `test-results/`.

## Step 16: Analyze reports

```bash
npm run test:allure
npm run test:allure:open
```

## Step 17: Run regression

```bash
npm run test:regression
```

## Step 18: Create a feature branch

```bash
git switch -c feature/update-users-test
```

## Step 19: Commit

```bash
npm run quality
git add package.json src tests docs README.md
git diff --cached
git commit -m "Improve user test coverage"
```

Adjust `git add` to include only files you changed.

## Step 20: Push

```bash
git push -u origin feature/update-users-test
```

## Step 21: Create a pull request

Open your fork on GitHub, select **Compare & pull request**, describe the change and tests, and submit the PR.

## Step 22: Observe CI

The GitHub Actions workflow runs quality checks followed by UI, API, regression, and end-to-end jobs. See the [CI/CD section](../README.md#23-cicd-integration) for triggers, setup, and artifacts.

## Step 23: Resolve pipeline failures

Open the failed job, inspect the log, download report artifacts, reproduce locally with the same command/environment, fix the implementation, rerun quality checks, and push the update.

## Step 24: Complete the pull request

Confirm checks pass, address review comments, and merge according to repository policy.
