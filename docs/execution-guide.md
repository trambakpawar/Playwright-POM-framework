# Execution Guide

## Setup

```bash
npm ci
npx playwright install --with-deps
cp .env.example .env
```

Run commands from the repository root.

## Execution flow

```mermaid
flowchart TD
    A[Install dependencies] --> B[Install required browser]
    B --> C[Configure environment]
    C --> D[Run typecheck, lint, and format checks]
    D --> E[Choose a suite or focused test]
    E --> F[Playwright executes tests]
    F --> G[Review Allure, JUnit, and failure evidence]
```

## Local execution

```bash
npm test
npm run test:ui
npm run test:api
npm run test:regression
npm run test:e2e
npm run test:smoke
npm run test:parallel
```

API, regression, and E2E scripts are available, but a suite needs matching `*.spec.ts` files to execute tests. The repository currently includes UI test scenarios.

## Browser execution

```bash
npm run test:chromium
npx playwright test --project=chromium tests/ui/directory.spec.ts
npx playwright test --project=api
```

The `api` project is configured, but Firefox and WebKit projects are currently commented out in `playwright.config.ts`.

## Debugging

```bash
npm run test:debug
npx playwright test --grep "should retrieve a user"
npx playwright show-trace test-results/<failure-directory>/trace.zip
```

## Reports

```bash
npm run test:allure
npm run test:allure:open
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm run format:check
npm run quality
```

## Troubleshooting

- Check `.env` URLs and credentials.
- Verify browser binaries with `npx playwright install --with-deps`.
- Confirm the application/API is reachable.
- Review the Allure report and retained traces.
- Reproduce CI settings with `HEADLESS=true`, Chromium, and the same test command.
