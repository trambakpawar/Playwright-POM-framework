# Reporting and Debugging

Playwright reporter and failure-evidence settings are configured in `playwright.config.ts`.

## Reporting flow

```mermaid
flowchart TD
    A[Playwright test run] --> B[Allure results]
    A --> C[JUnit XML]
    A --> D{Test failure?}
    D -- Yes --> E[Screenshot, video, and trace]
    D -- No --> F[Review test summary]
    B --> G[Generate and open Allure report]
    C --> H[CI test-result integration]
    E --> I[Inspect failure evidence]
```

## Output locations

| Output         | Location                   | Purpose                                |
| -------------- | -------------------------- | -------------------------------------- |
| Allure results | `allure-results/`          | Raw results consumed by Allure         |
| JUnit XML      | `test-results/results.xml` | CI test-result integration             |
| Screenshots    | `test-results/`            | Captured on test failure               |
| Videos         | `test-results/`            | Retained on test failure               |
| Traces         | `test-results/`            | Retained on test failure for diagnosis |

Generated reports and test results are ignored by Git. Do not commit generated output or secret-bearing traces.

## Generate and open an Allure report

Run tests first so `allure-results/` contains results, then:

```bash
npm run test:allure
npm run test:allure:open
```

The `test:allure` script generates `allure-report/`; `test:allure:open` serves it locally.

## Debug a failed test

Run a focused test with Playwright's debugger:

```bash
npm run test:debug -- tests/ui/directory.spec.ts
```

Open a retained trace:

```bash
npx playwright show-trace test-results/<failure-directory>/trace.zip
```

Review the error, trace timeline, screenshot, video, browser console, and relevant network requests. Reproduce the failure with the same environment, browser project, and credentials as CI.

## CI artifacts

GitHub Actions uploads `allure-results/` and `test-results/` for the UI, API, regression, and end-to-end jobs. These are raw results and diagnostic evidence; the workflow does not generate an Allure HTML report.

Jenkins publishes the JUnit XML and archives `test-results/`. Its HTML Publisher step expects `playwright-report/index.html`, but the current Playwright configuration does not enable a Playwright HTML reporter. Configure a reporter before expecting that HTML report to exist. The Jenkins pipeline does not currently archive `allure-results/`.

## Safe handling

Reports, screenshots, videos, and traces may contain application data. Keep access limited, use test-only accounts, and avoid uploading artifacts that contain secrets or personal data.
