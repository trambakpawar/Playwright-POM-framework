# Playwright TypeScript Enterprise Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-blue)

A beginner-friendly UI, API, and integration test framework built with Playwright Test and TypeScript.

## 1. Framework Overview

The framework provides reusable fixtures, Page Objects, an API client, Zod response validation, test-data factories, HTML/Allure reports, and GitHub Actions pipelines. It is designed to keep test scenarios readable while centralizing browser, environment, authentication, and reporting behavior.

## 2. Framework Objectives

- Execute reliable UI, API, and integration tests.
- Reuse browser pages, components, API clients, data, and fixtures.
- Support local and CI execution with the same commands.
- Produce screenshots, videos, traces, HTML reports, and Allure results on failure.
- Make test setup and extension understandable for beginner testers.

## 3. Technology Stack

| Technology      | Purpose                           |
| --------------- | --------------------------------- |
| Node.js 22      | JavaScript runtime                |
| npm             | Dependency management             |
| TypeScript      | Typed implementation              |
| Playwright Test | UI/API test runner and assertions |
| Zod             | Runtime API response validation   |
| Faker.js        | Generated test data               |
| Pino            | Structured logging                |
| ESLint/Prettier | Code quality and formatting       |
| Allure/HTML     | Reporting                         |
| GitHub Actions  | CI/CD                             |

## 4. Prerequisites

Install:

- [Git](https://git-scm.com/)
- [Node.js 22](https://nodejs.org/) (npm is included)
- [Visual Studio Code](https://code.visualstudio.com/)

Verify installation:

```bash
git --version
node --version
npm --version
```

Run all commands below from the repository root—the directory containing `package.json`.

## 5. Fork and Clone

Fork the repository on GitHub, then clone your fork:

```bash
git clone https://github.com/YOUR_USERNAME/PlaywrightPOM.git
cd PlaywrightPOM
git remote add upstream https://github.com/trambak1912/PlaywrightPOM.git
```

## 6. Initial Setup

```bash
npm ci
npx playwright install --with-deps
cp .env.example .env
```

Use `npm ci` for repeatable locked installs. Use `npm install` only when intentionally changing dependencies.

## 7. Project Structure

```text
.github/workflows/    GitHub Actions CI, regression, and scheduled workflows
src/config/           Environment configuration
src/fixtures/         Playwright fixtures and dependency lifecycle
src/pages/            Page Object Model classes
src/components/       Reusable page components
src/api/              API client and endpoint wrappers
src/schemas/          Zod response contracts
src/utils/            Logging and test-data utilities
tests/ui/             UI test scenarios
tests/api/            API test scenarios
tests/integration/    API/UI integration scenarios
test-data/            Static test data
docs/                 Architecture and usage documentation
playwright.config.ts  Browser, reporter, retry, timeout, and project settings
package.json          Scripts and dependencies
```

## 8. Architecture and Execution Flow

```text
Test specification
  -> custom fixture
  -> Page Object or API client
  -> Playwright action/request
  -> assertion
  -> HTML/Allure reports and failure artifacts
```

- Put application interactions in page objects/components or API classes.
- Keep assertions and scenario intent in test files.
- Use fixtures to share browser/API resources.
- Keep secrets in environment variables, never in source files.

See [architecture.md](docs/architecture.md) and [design-decisions.md](docs/design-decisions.md).

## 9. Environment and Credential Configuration

Edit `.env`:

```dotenv
UI_BASE_URL=https://example.com
API_BASE_URL=https://jsonplaceholder.typicode.com
TEST_ENV=qa
TEST_USERNAME=
TEST_PASSWORD=
API_TOKEN=
HEADLESS=true
LOG_LEVEL=info
```

UI/API base URLs and `TEST_ENV` have safe defaults. UI credential tests are skipped when `TEST_USERNAME` or `TEST_PASSWORD` is absent. `API_TOKEN` is sent only as `Authorization: Bearer <token>` when configured. Never commit `.env`.

For the real application:

1. Set `UI_BASE_URL` to the application origin.
2. Set `API_BASE_URL` to the API origin.
3. Add valid credentials as environment variables or GitHub secrets.
4. Update only the page locators that differ from the application.

## 10. Browser Configuration

All supported Playwright projects are in `playwright.config.ts`: Chromium, Firefox, and WebKit. `HEADLESS=true` is the default. Set `HEADLESS=false` for a headed browser. CI overrides local behavior with retries and two workers.

## 11. First Test

API tests do not require application credentials:

```bash
npm run test:api -- --project=chromium
```

Expected result: Playwright executes the scenarios in `tests/api/`; the HTML report is written to `playwright-report/`.

## 12. Test Execution Commands

| Goal               | Command                                               |
| ------------------ | ----------------------------------------------------- |
| All tests          | `npm test`                                            |
| UI tests           | `npm run test:ui`                                     |
| API tests          | `npm run test:api`                                    |
| Integration tests  | `npm run test:integration`                            |
| Smoke tests        | `npm run test:smoke`                                  |
| Regression tests   | `npm run test:regression`                             |
| One file           | `npx playwright test tests/api/users.spec.ts`         |
| One test name      | `npx playwright test --grep "should retrieve a user"` |
| By tag             | `npx playwright test --grep "@smoke"`                 |
| One browser        | `npm run test:chromium`                               |
| Headed mode        | `npm run test:headed`                                 |
| Parallel workers   | `npm run test:parallel`                               |
| Debug              | `npm run test:debug`                                  |
| TypeScript         | `npm run typecheck`                                   |
| ESLint             | `npm run lint`                                        |
| Formatting check   | `npm run format:check`                                |
| All quality checks | `npm run quality`                                     |

Headless mode can also be overridden temporarily:

```bash
HEADLESS=true npx playwright test
```

## 13. Adding a New Test

Add a scenario to the appropriate existing suite or create a matching `*.spec.ts` file.

```typescript
import { test, expect } from '../../src/fixtures/test.fixture';

test('should retrieve a user @smoke', async ({ usersApi }) => {
  const response = await usersApi.getUser(1);

  expect(response.status()).toBe(200);
  expect(await response.json()).toMatchObject({ id: 1 });
});
```

Use `test.describe()` for grouping and tags in test titles. Add UI interactions through fixtures or page objects instead of long Playwright chains in specifications.

## 14. Updating an Existing Test

1. Open the relevant file under `tests/ui`, `tests/api`, or `tests/integration`.
2. Change scenario data or assertions only.
3. Update selectors or interactions in `src/pages/` or `src/components/`.
4. Update API endpoints in `src/api/users.api.ts` or another endpoint class.
5. Run the specific file, then its suite.

## 15. Page Objects and Components

Page objects extend `BasePage` and own locators plus interactions for one application page. Shared repeated areas belong in `src/components/`. Prefer role and label locators:

```typescript
this.submitButton = page.getByRole('button', { name: 'Submit' });
```

Avoid XPath and unstable generated selectors.

## 16. Test Data

Use `TestDataFactory` for generated data:

```typescript
const user = TestDataFactory.createUser();
```

Static JSON belongs in `test-data/`. Import static JSON only if it represents stable, non-secret test data.

## 17. Reports and Debugging

Open the HTML report:

```bash
npm run report:html
```

Generate and open Allure:

```bash
npm run test:allure
npm run test:allure:open
```

Failed tests collect screenshots, videos, and traces in `test-results/`. Open the HTML report, inspect the failure, then open the trace:

```bash
npx playwright show-trace test-results/<failure-directory>/trace.zip
```

Debug a test:

```bash
npm run test:debug -- tests/api/users.spec.ts
```

## 18. Troubleshooting

| Problem                           | Resolution                                                           |
| --------------------------------- | -------------------------------------------------------------------- |
| `tsc: not found`                  | Run `npm ci`                                                         |
| Browser executable missing        | Run `npx playwright install --with-deps`                             |
| Missing environment values        | Copy `.env.example` to `.env` and configure URLs                     |
| Login test is skipped             | Set both UI credentials                                              |
| Selector not found                | Inspect the live page and replace brittle locators with roles/labels |
| API schema failure                | Verify the response contract and endpoint URL                        |
| CI passes locally but fails in CI | Compare environment variables, browser binary, workers, and retries  |

## 19. Git and GitHub Workflow

```bash
git status
git switch -c feature/my-test
# edit files
npm run quality
npx playwright test tests/api --project=chromium
git add <changed-files>
git commit -m "Add or update test scenario"
git push -u origin feature/my-test
```

Create a pull request from the feature branch on GitHub. Keep commits small and include no generated reports or `.env` files.

## 20. CI/CD

GitHub Actions workflows:

| Workflow                                           | Trigger                    | Purpose                               |
| -------------------------------------------------- | -------------------------- | ------------------------------------- |
| [ci.yml](.github/workflows/ci.yml)                 | Push, pull request, manual | Quality checks and Chromium API tests |
| [regression.yml](.github/workflows/regression.yml) | Manual                     | Select environment and browser        |
| [scheduled.yml](.github/workflows/scheduled.yml)   | Weekdays 18:30 UTC, manual | Cross-browser matrix                  |

Configure repository secrets and variables under **Settings → Secrets and variables → Actions**:

- Variables: `UI_BASE_URL`, `API_BASE_URL`
- Secrets: `TEST_USERNAME`, `TEST_PASSWORD`, `API_TOKEN` if the application requires it

Never put credentials in workflow YAML or `.env.example`.

After a run, open **Actions**, select the run, review the job log, and download its report artifacts.

## 21. Frequently Asked Questions

**Where should I create a test?** Add UI/API behavior under the matching `tests/` directory.

**Where should I add application selectors?** In a Page Object or component.

**Why was the login test skipped?** No UI credentials were configured.

**Can I run all browsers locally?** Yes, `npx playwright test`; browsers must first be installed.

**How are failures retried in CI?** `playwright.config.ts` enables two retries for CI and forbids `.only`.

## 22. Additional Documentation

- [Beginner end-to-end guide](docs/beginner-guide.md)
- [Architecture](docs/architecture.md)
- [Execution guide](docs/execution-guide.md)
- [Design decisions](docs/design-decisions.md)
- [Gap analysis](docs/gap-analysis.md)
