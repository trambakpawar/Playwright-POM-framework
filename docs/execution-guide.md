# Execution Guide

## Setup

```bash
npm ci
npx playwright install --with-deps
cp .env.example .env
```

Run commands from the repository root.

## Local execution

```bash
npm test
npm run test:ui
npm run test:api
npm run test:integration
npm run test:smoke
npm run test:regression
npm run test:parallel
```

## Browser execution

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
npx playwright test --project=chromium tests/api/users.spec.ts
```

## Debugging

```bash
npm run test:debug
npx playwright test --grep "should retrieve a user"
npx playwright show-trace test-results/<failure-directory>/trace.zip
```

## Reports

```bash
npm run report:html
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
- Review Playwright HTML reports and retained traces.
- Reproduce CI settings with `HEADLESS=true`, Chromium, and the same test command.
