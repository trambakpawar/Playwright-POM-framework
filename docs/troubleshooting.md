# Troubleshooting

Start with the command output and the exact test environment. Reproduce failures using the same Node.js version, browser project, environment values, and test command as CI.

## Diagnostic flow

```mermaid
flowchart TD
    A[Capture the first error] --> B{Configuration or environment error?}
    B -- Yes --> C[Check Node.js and validated environment variables]
    B -- No --> D{Browser launch error?}
    D -- Yes --> E[Install browser binary and OS dependencies]
    D -- No --> F{Test or assertion failure?}
    F -- Yes --> G[Inspect trace, screenshot, and test data]
    F -- No --> H{CI-only failure?}
    H -- Yes --> I[Compare CI environment, secrets, and project]
    H -- No --> J[Check reporter output and command]
    C --> K[Rerun focused test]
    E --> K
    G --> K
    I --> K
    J --> K
```

| Symptom                                       | Checks and resolution                                                                                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm ci` fails                                | Use Node.js 22, run it from the repository root, and check registry/network access.                                                                            |
| TypeScript reports invalid environment values | Check `UI_BASE_URL` and `API_BASE_URL` are valid URLs; `TEST_ENV`, `HEADLESS`, and `LOG_LEVEL` must be supported values in `src/config/environment.config.ts`. |
| Playwright cannot find a browser              | Run `npx playwright install`; on Linux, install OS dependencies with `npx playwright install --with-deps chromium`.                                            |
| No tests are found                            | Check the file is named `*.spec.ts`, is under a directory matched by the selected project, and that the project is enabled in `playwright.config.ts`.          |
| Authentication setup is skipped               | Set both `TEST_USERNAME` and `TEST_PASSWORD` for a test-only account. The setup deliberately skips when either is missing.                                     |
| Authentication fails                          | Confirm the target `UI_BASE_URL`, credentials, page locators, and success condition in `LoginPage` and `tests/auth.setup.ts`.                                  |
| API request fails                             | Check `API_BASE_URL`, endpoint paths, API availability, and whether `API_TOKEN` is required.                                                                   |
| Response schema validation fails              | Compare the actual response with the Zod schema in `src/schemas/`; update the schema only when the API contract has changed.                                   |
| Jenkins reports an unconfigured NodeJS tool   | Install/enable the NodeJS Jenkins plugin and add a tool installation named exactly `NodeJS`, matching the Jenkinsfile.                                         |
| Jenkins cannot launch Chromium                | Install browser system libraries on the agent or use an agent image that includes Playwright browser dependencies.                                             |
| Jenkins HTML report is missing                | The current Playwright config does not enable the HTML reporter, so `playwright-report/index.html` is not generated. See [Reporting](./reporting.md).          |
| Allure report is empty                        | Run tests first and verify `allure-results/` exists before running `npm run test:allure`.                                                                      |
| Test is flaky or fails only in CI             | Inspect the trace and screenshot, check test isolation and shared data, and compare CI workers/retries and environment settings.                               |

## Useful diagnostic commands

```bash
node --version
npm --version
npx playwright --version
npx playwright test --list
npm run typecheck
npm run lint
npm run format:check
```

Do not resolve failures by suppressing errors, ignoring failed assertions, or printing credentials. Correct the underlying configuration or test behavior and rerun the focused test.
