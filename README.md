# Playwright TypeScript Enterprise Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-blue)

A beginner-friendly UI, API, and integration test framework built with Playwright Test and TypeScript.

## Table of Contents

- [1. Framework Overview](#1-framework-overview)
- [2. Framework Objectives](#2-framework-objectives)
- [3. Technology Stack](#3-technology-stack)
- [4. Prerequisites](#4-prerequisites)
- [5. Fork and Clone](#5-fork-and-clone)
- [6. Initial Setup](#6-initial-setup)
- [7. Project Structure](#7-project-structure)
- [8. Architecture and Execution Flow](#8-architecture-and-execution-flow)
  - [High-Level Architecture](#81-high-level-architecture)
  - [Low-Level Architecture](#82-low-level-architecture)
  - [Framework Design Documentation](#83-framework-design-documentation)
  - [Architecture Decision Records](#84-architecture-decision-records)
  - [Trade-Off Analysis](#85-trade-off-analysis)
  - [Execution Strategy](#86-execution-strategy)
  - [Coding Standards](#87-coding-standards)
  - [Maintenance Strategy](#88-maintenance-strategy)
- [9. Environment and Credential Configuration](#9-environment-and-credential-configuration)
- [10. Browser Configuration](#10-browser-configuration)
- [11. First Test](#11-first-test)
- [12. Test Execution Commands](#12-test-execution-commands)
- [13. Adding a New Test](#13-adding-a-new-test)
- [14. Updating an Existing Test](#14-updating-an-existing-test)
- [15. Page Objects and Components](#15-page-objects-and-components)
- [16. Test Data](#16-test-data)
- [17. Reports and Debugging](#17-reports-and-debugging)
- [18. Troubleshooting](#18-troubleshooting)
- [19. Git and GitHub Workflow](#19-git-and-github-workflow)
- [20. CI/CD](#20-cicd)
  - [GitHub Actions: `ci.yml`](#github-actions-ciyml)
    - [Set up and run GitHub Actions](#set-up-and-run-github-actions)
  - [Jenkins: `Jenkinsfile`](#jenkins-jenkinsfile)
    - [Set up and run Jenkins](#set-up-and-run-jenkins)
  - [Local preflight checks for GitHub Actions](#local-preflight-checks-for-github-actions)
- [21. Frequently Asked Questions](#21-frequently-asked-questions)
- [22. Additional Documentation](#22-additional-documentation)

## 1. Framework Overview

The framework provides reusable fixtures, Page Objects, an API client, Zod response validation, test-data factories, Allure reporting, and GitHub Actions pipelines. It is designed to keep test scenarios readable while centralizing browser, environment, authentication, and reporting behavior.

## 2. Framework Objectives

- Execute reliable UI, API, and integration tests.
- Reuse browser pages, components, API clients, data, and fixtures.
- Support local and CI execution with the same commands.
- Produce Allure reports with screenshots, videos, and traces available as failure evidence.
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
| Allure          | Test reporting                    |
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
  -> Allure report and failure evidence
```

- Put application interactions in page objects/components or API classes.
- Keep assertions and scenario intent in test files.
- Use fixtures to share browser/API resources.
- Keep secrets in environment variables, never in source files.

See [architecture.md](docs/architecture.md) and [design-decisions.md](docs/design-decisions.md).

### 8.1 High-Level Architecture

The framework is organized as a layered automation platform. Test specifications express user or API behavior, while fixtures and framework modules supply browser and request capabilities.

#### System Context Diagram

```mermaid
C4Context
    title Playwright Automation Framework - System Context

    Person(tester, "Automation Tester", "Creates, maintains, and executes test scenarios")
    Person(developer, "Software Developer", "Reviews CI failures and application behavior")
    System(framework, "Playwright Test Framework", "Runs UI, API, integration, smoke, and regression tests")
    System_Ext(application, "Application Under Test", "Web UI and REST API")
    System_Ext(github, "GitHub Actions", "Runs quality checks and test workflows")
    System_Ext(reports, "Report Artifacts", "Allure results and failure evidence")

    Rel(tester, framework, "Configures and executes")
    Rel(developer, framework, "Runs and reviews")
    Rel(github, framework, "Triggers")
    Rel(framework, application, "Automates browser and HTTP requests")
    Rel(framework, reports, "Publishes")
```

#### Container and Package Diagram

```mermaid
flowchart TB
    subgraph Source["Source Repository"]
        subgraph Tests["Test Layer"]
            UI["tests/ui"]
            API["tests/api"]
            Integration["tests/integration"]
        end

        subgraph Framework["Framework Infrastructure"]
            Fixtures["src/fixtures"]
            Pages["src/pages"]
            Components["src/components"]
            ApiLayer["src/api"]
            Schemas["src/schemas"]
            Config["src/config"]
            Utils["src/utils"]
        end

        subgraph Delivery["Delivery and Documentation"]
            Workflows[".github/workflows"]
            Docs["docs/"]
            Readme["README.md"]
        end
    end

    UI --> Fixtures
    API --> Fixtures
    Integration --> Fixtures
    Fixtures --> Pages
    Fixtures --> Components
    Fixtures --> ApiLayer
    Pages --> Components
    ApiLayer --> Schemas
    Fixtures --> Config
    Fixtures --> Utils
    Workflows --> Tests
    Workflows --> Config
```

```mermaid
flowchart LR
    Developer["Developer or CI pipeline"] --> Runner["Playwright Test runner"]
    Runner --> UIFlow["UI test suite"]
    Runner --> APIFlow["API test suite"]
    Runner --> IntegrationFlow["Integration test suite"]

    UIFlow --> Fixtures["Custom fixtures"]
    APIFlow --> Fixtures
    IntegrationFlow --> Fixtures

    Fixtures --> Pages["Page Objects"]
    Fixtures --> Components["Reusable components"]
    Fixtures --> ApiClients["API clients"]

    Pages --> Browser["Chromium / Firefox / WebKit"]
    Components --> Browser
    ApiClients --> Api["Application REST API"]
    Browser --> Application["Application under test"]

    Runner --> Config["Environment configuration"]
    Runner --> Reports["Allure report"]
    Runner --> Evidence["Screenshots, videos, and traces"]
```

**Responsibilities**

| Area                   | Responsibility                                                  |
| ---------------------- | --------------------------------------------------------------- |
| `tests/`               | Scenario intent, test grouping, tags, and assertions            |
| `src/fixtures/`        | Dependency injection and resource setup/cleanup                 |
| `src/pages/`           | Page-specific locators and interactions                         |
| `src/components/`      | Shared UI regions used across pages                             |
| `src/api/`             | HTTP operations and endpoint-specific methods                   |
| `src/schemas/`         | Runtime response contracts                                      |
| `src/config/`          | Environment and secret-derived configuration                    |
| `src/utils/`           | Shared data generation and logging                              |
| `playwright.config.ts` | Projects, browser behavior, retries, reporters, and diagnostics |
| `.github/workflows/`   | CI, manual regression, and scheduled execution                  |

### 8.2 Low-Level Architecture

The following diagram shows one browser test and one API test through the framework implementation.

#### Fixture and Dependency Diagram

```mermaid
classDiagram
    class TestFixture {
        +loginPage
        +header
        +usersApi
        +apiContext
    }

    class BasePage {
        <<abstract>>
        #page
        +navigate(path)
        +waitForPageLoad()
        +expectTitle(title)
        +getCurrentUrl()
    }

    class LoginPage {
        +usernameInput
        +passwordInput
        +loginButton
        +login(username, password)
    }

    class HeaderComponent {
        +header
        +expectVisible()
    }

    class ApiClient {
        #request
        +get(path)
        +post(path, data)
        +put(path, data)
        +patch(path, data)
        +delete(path)
    }

    class UsersApi {
        +getUser(userId)
        +getUsers()
        +createUser(data)
    }

    class Environment {
        +UI_BASE_URL
        +API_BASE_URL
        +TEST_ENV
        +TEST_USERNAME
        +TEST_PASSWORD
        +API_TOKEN
        +HEADLESS
    }

    BasePage <|-- LoginPage
    ApiClient <|-- UsersApi
    TestFixture --> LoginPage
    TestFixture --> HeaderComponent
    TestFixture --> UsersApi
    TestFixture --> Environment
```

```mermaid
sequenceDiagram
    participant Spec as Test specification
    participant Fixture as test.fixture
    participant Page as LoginPage
    participant Browser as Playwright browser
    participant App as Application

    Spec->>Fixture: Request loginPage
    Fixture->>Page: Instantiate with Page
    Spec->>Page: navigate(path)
    Page->>Browser: goto(path)
    Browser->>App: HTTP navigation
    App-->>Browser: HTML response
    Spec->>Page: login(username, password)
    Page->>Browser: Fill and click
    Browser->>App: Form submission
    Spec->>Browser: Assert resulting URL or state
```

```mermaid
sequenceDiagram
    participant Spec as Test specification
    participant Fixture as test.fixture
    participant Users as UsersApi
    participant Client as ApiClient
    participant Context as APIRequestContext
    participant API as REST API
    participant Zod as Zod schema

    Spec->>Fixture: Request usersApi
    Fixture->>Context: Create request context
    Context->>Context: Configure baseURL and optional bearer token
    Fixture->>Users: Instantiate UsersApi
    Spec->>Users: getUser(id)
    Users->>Client: get("/users/{id}")
    Client->>Context: GET request
    Context->>API: HTTP request
    API-->>Context: HTTP response
    Context-->>Client: APIResponse
    Client-->>Spec: APIResponse
    Spec->>Zod: Parse response body
    Zod-->>Spec: Validated data or validation errors
    Spec->>Fixture: Dispose request context after test
```

### 8.3 Framework Design Documentation

**Test package model**

- `tests/ui/` contains browser behavior.
- `tests/api/` contains REST endpoint behavior.
- `tests/integration/` contains combined API/UI scenarios.
- Test names describe behavior and may include `@smoke` or `@regression`.

**Fixture lifecycle**

Playwright creates fixtures lazily for tests that request them. Page and component fixtures remain scoped to the test worker, while `apiContext` creates a request context and disposes it after `use(context)` completes.

**Page Object model**

`BasePage` supplies shared navigation and page-state helpers. Specialized classes such as `LoginPage` own locators and interaction methods. `HeaderComponent` represents a reusable page region.

**API abstraction**

`ApiClient` contains common HTTP verbs. Application-specific wrappers such as `UsersApi` expose domain endpoints, keeping request mechanics out of specifications.

**Configuration model**

`environment.config.ts` loads `.env`, validates URLs and supported environment names with Zod, and exposes typed configuration to fixtures and tests. `.env` is local and must not be committed.

**Evidence and reporting**

Allure is the sole Playwright reporter and writes results to `allure-results/`. Generate and open the Allure report with the commands in [Reports and Debugging](#17-reports-and-debugging). Failure screenshots, videos, and traces are stored in `test-results/` as diagnostic evidence, not as separate reports.

### 8.4 Architecture Decision Records

#### ADR-001: Use Playwright Test

- **Status:** Accepted
- **Decision:** Use Playwright Test instead of adding a separate UI or API runner.
- **Why:** It provides browser/API contexts, fixtures, assertions, parallelism, retries, projects, traces, videos, and reporters in one runner.
- **Consequences:** The framework follows Playwright APIs and configuration conventions.

#### ADR-002: Use TypeScript

- **Status:** Accepted
- **Decision:** Implement framework code and tests in strict TypeScript.
- **Why:** Static types improve refactoring, editor feedback, and contracts between fixtures, page objects, API clients, and tests.
- **Consequences:** Source must pass `tsc --noEmit`; `any` is prohibited by ESLint.

#### ADR-003: Use Page Objects and components

- **Status:** Accepted
- **Decision:** Encapsulate UI locators and interactions in Page Objects and components.
- **Why:** This separates application interaction details from test intent and limits selector maintenance.
- **Consequences:** Test specifications should use page/component methods rather than duplicate Playwright locator chains.

#### ADR-004: Use typed Playwright fixtures

- **Status:** Accepted
- **Decision:** Declare framework dependencies in `test.extend()` and expose only typed fixtures.
- **Why:** Fixtures provide isolation, lazy setup, cleanup, and dependency reuse without global state.
- **Consequences:** New shared resources should be added to `FrameworkFixtures` and registered in `test.fixture.ts`.

#### ADR-005: Use Zod for API response contracts

- **Status:** Accepted
- **Decision:** Use Zod to validate relevant API response shapes at runtime.
- **Why:** API responses are external data and should not be trusted solely based on TypeScript types.
- **Consequences:** Contract changes require deliberate schema and test updates.

#### ADR-006: Use environment variables and a Zod schema

- **Status:** Accepted
- **Decision:** Configure environments through `.env` locally and repository variables/secrets in CI.
- **Why:** This avoids environment-specific code and credentials in the repository.
- **Consequences:** Required URLs must be valid and secrets must be configured in GitHub Actions for dependent scenarios.

#### ADR-007: Use GitHub Actions

- **Status:** Accepted
- **Decision:** Use GitHub Actions for push, pull-request, manual, and scheduled execution.
- **Why:** It integrates with repository branches and pull requests and supports dependency caching, artifacts, and matrix execution.
- **Consequences:** Workflow commands and repository secrets must remain synchronized with local scripts.

#### ADR-008: Use Allure for test reporting

- **Status:** Accepted
- **Decision:** Use Allure as the only test reporter and retain screenshots, videos, and traces as failure evidence.
- **Why:** A single report format keeps local and CI test results consistent while preserving diagnostic details for failures.
- **Consequences:** CI workflows upload Allure results and test evidence, and generated result folders must remain ignored.

### 8.5 Trade-Off Analysis

| Decision                   | Benefit                                         | Cost or risk                                          | Mitigation                                                      |
| -------------------------- | ----------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------- |
| Parallel execution         | Faster feedback and better resource usage       | Shared data or external state can cause interference  | Isolate tests and use generated data                            |
| Multiple browser projects  | Detects cross-browser defects                   | Longer local and CI execution                         | Use API/smoke coverage first, then browser matrices             |
| Page Object Model          | Encapsulated maintenance and readable tests     | Added abstraction and file navigation                 | Keep methods action-focused; do not duplicate assertions        |
| Zod response validation    | Detects malformed API contracts                 | Requires maintenance as schemas change                | Keep schemas near API types and update with contract changes    |
| CI retries                 | Reduces noise from known transient failures     | Can hide persistent defects and increase runtime      | Limit retries to CI and investigate repeated failures           |
| Environment placeholders   | Framework runs safely for public API tests      | UI tests may be skipped                               | Configure real repository variables/secrets before UI execution |
| Allure report and evidence | Consistent reporting and useful failure details | Disk usage and artifact handling                      | Retain artifacts for 14-30 days and ignore generated folders    |
| Shared API context fixture | Correct request lifecycle and token propagation | Fixture complexity compared with direct request calls | Centralize auth and dispose the context in the fixture          |

### 8.6 Execution Strategy

#### Local Execution Diagram

```mermaid
flowchart TD
    Start["Developer change"] --> Quality["npm run quality"]
    Quality --> Typecheck["TypeScript validation"]
    Quality --> Lint["ESLint validation"]
    Quality --> Format["Prettier validation"]

    Typecheck --> Focused["Run changed test file"]
    Lint --> Focused
    Format --> Focused

    Focused --> Suite{"Affected suite"}
    Suite -->|UI| UI["npm run test:ui"]
    Suite -->|API| API["npm run test:api"]
    Suite -->|Integration| Integration["npm run test:integration"]

    UI --> SmokeRegression["Run smoke or regression"]
    API --> SmokeRegression
    Integration --> SmokeRegression
    SmokeRegression --> Full["npm test"]
    Full --> Pass{"Pass?"}
    Pass -->|Yes| PR["Create pull request"]
    Pass -->|No| Debug["Open Allure report and inspect trace"]
    Debug --> Fix["Fix test or application configuration"]
    Fix --> Quality
```

#### CI/CD Execution Diagram

```mermaid
flowchart LR
    Push["Push or pull request"] --> CI["Playwright CI workflow"]
    Dispatch["Manual dispatch"] --> Regression["Full Regression workflow"]
    Schedule["Scheduled trigger"] --> Nightly["Nightly workflow"]

    CI --> Install["npm ci"]
    Regression --> Install
    Nightly --> Install

    Install --> Browser["Install target browser"]
    Browser --> Quality["TypeScript, ESLint, and Prettier"]
    Quality --> Execute{"Test selection"}

    Execute -->|CI| Chromium["Chromium UI tests"]
    Execute -->|Regression| Selected["Selected environment and browser"]
    Execute -->|Nightly| Matrix["Chromium, Firefox, and WebKit matrix"]

    Chromium --> Reports["Collect Allure results and evidence"]
    Selected --> Reports
    Matrix --> Reports

    Reports --> Status{"Test status"}
    Status -->|Pass| Success["Green CI status"]
    Status -->|Fail| Upload["Upload failure artifacts"]
    Upload --> Logs["Developer reviews logs and reports"]
```

#### Failure and Diagnostic Diagram

```mermaid
flowchart TD
    Failure["Test failure"] --> Type{"Failure category"}
    Type -->|UI| Screenshot["Screenshot and video"]
    Type -->|API| Status["Response status and body"]
    Type -->|Both| Trace["Playwright trace"]

    Screenshot --> Report["Allure report"]
    Status --> Schema["Zod validation or endpoint error"]
    Trace --> Report
    Schema --> Report
    Report --> Reproduce["Reproduce locally"]
    Reproduce --> Cause{"Root cause"}
    Cause -->|Locator| PageObject["Update Page Object or component"]
    Cause -->|Endpoint| ApiClass["Update API wrapper or schema"]
    Cause -->|Environment| Config["Update environment or secret"]
    Cause -->|Flaky timing| Sync["Improve synchronization and isolation"]
    PageObject --> Verify["Run focused and regression tests"]
    ApiClass --> Verify
    Config --> Verify
    Sync --> Verify
```

**Local feedback tiers**

1. Run `npm run typecheck`, `npm run lint`, and `npm run format:check`.
2. Run the changed test file.
3. Run its suite (`test:api`, `test:ui`, or `test:integration`).
4. Run smoke or regression coverage.
5. Run all configured projects before a pull request.

**Suite strategy**

- **Smoke:** Critical API and login paths.
- **Regression:** Broader API validation and navigation behavior.
- **API:** Fast and deterministic public/target API validation.
- **Integration:** Cross-layer scenarios.
- **Cross-browser:** Chromium, Firefox, and WebKit.

**CI strategy**

- Pull requests and pushes run static quality checks and Chromium API tests.
- Manual regression selects environment and browser.
- Scheduled execution runs Chromium, Firefox, and WebKit in a matrix.
- CI retries eligible transient failures twice and uses two workers.
- Artifacts are uploaded even when a job fails.

**Failure handling**

- Inspect terminal output first.
- Generate and open the Allure report.
- Review screenshot, video, and trace for UI failures.
- Review response status and Zod validation for API failures.
- Reproduce with the same project and environment variables.

## 8.7 Coding Standards

- Enable and preserve strict TypeScript settings.
- Do not use `any`; handle unknown API bodies explicitly.
- Use descriptive test names and test title tags.
- Keep test bodies focused on setup, behavior, and assertions.
- Put application locators in Page Objects or components.
- Put endpoint operations in API wrappers.
- Reuse fixtures for browser and API resources.
- Prefer role and label locators over CSS/XPath selectors.
- Do not hardcode credentials or environment-specific values.
- Use `expect` for assertions and Zod for API response contract checks.
- Keep tests independent and parallel-safe.
- Use generated or static test data; do not depend on mutable shared state.
- Format source with Prettier and validate it with ESLint.
- Keep code changes small and run the focused test before the full suite.

**Naming conventions**

- Files: `*.page.ts`, `*.component.ts`, `*.api.ts`, `*.spec.ts`, `*.schema.ts`.
- Classes: PascalCase, such as `LoginPage` or `UsersApi`.
- Methods: lower camelCase and action-oriented, such as `login()` or `getUser()`.
- Fixtures: lower camelCase, such as `loginPage`, `usersApi`, or `apiContext`.
- Tags: lowercase suite tags such as `@smoke` and `@regression`.

**Definition of done**

Before merging changes, run:

```bash
npm run quality
npx playwright test tests/api --project=chromium
```

Add the relevant browser/UI suite when UI behavior changed.

### 8.8 Maintenance Strategy

- **Dependencies:** Review `package.json` and `package-lock.json` together. Use `npm ci` for CI and `npm install` only for intentional dependency updates.
- **Browsers:** Run `npx playwright install --with-deps` after Playwright upgrades.
- **Locators:** When an application UI changes, update Page Objects/components before the test assertion.
- **API contracts:** Update Zod schemas and endpoint wrappers together when response contracts change.
- **Environments:** Add new environment values to `.env.example`, Zod validation, fixture usage, and CI workflow configuration.
- **Secrets:** Rotate repository secrets without changing source code and never commit `.env`.
- **Reports:** Remove or rotate old generated directories and uploaded artifacts according to retention policy.
- **Flaky tests:** Reproduce locally, collect a trace, inspect the failing application state, fix isolation or synchronization, and only then adjust retries/timeouts.
- **Dependencies and security:** Run `npm audit` after dependency updates and evaluate breaking changes before force-fixing packages.
- **Documentation:** Update this README and `docs/` whenever architecture, commands, workflow triggers, configuration, or conventions change.
- **Git hygiene:** Do not commit `node_modules`, `.env`, reports, `test-results`, traces, or Allure output.

#### Maintenance and Ownership Diagram

```mermaid
flowchart TB
    subgraph Test["Test Maintenance"]
        TestChange["Scenario changes"]
        Spec["Update tests/*.spec.ts"]
        Locator["Update Page Object or component"]
        Api["Update API wrapper or Zod schema"]
        TestChange --> Spec
        TestChange --> Locator
        TestChange --> Api
    end

    subgraph Infra["Framework Maintenance"]
        Dependency["Dependency update"]
        ConfigChange["Environment or secret change"]
        Reporter["Reporter or browser change"]
        Lock["Update package-lock.json"]
        Env["Update Zod and .env.example"]
        Playwright["Update playwright.config.ts"]
        Dependency --> Lock
        ConfigChange --> Env
        Reporter --> Playwright
    end

    subgraph CI["CI Maintenance"]
        Workflow["Update workflow"]
        Trigger["Push, PR, schedule, or dispatch"]
        Artifact["Update report artifacts"]
        Workflow --> Trigger
        Workflow --> Artifact
    end

    Spec --> Quality["npm run quality"]
    Locator --> Quality
    Api --> Quality
    Lock --> Quality
    Env --> Quality
    Playwright --> Quality
    Quality --> Execute["Run focused and cross-browser tests"]
    Execute --> Workflow
```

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

All supported Playwright projects are in `playwright.config.ts`: Chromium, Firefox, and WebKit. `HEADLESS=true` is the default. Set `HEADLESS=false` for a headed browser. CI overrides local behavior with retries and eight workers.

## 11. First Test

API tests do not require application credentials:

```bash
npm run test:api -- --project=chromium
```

Expected result: Playwright executes the scenarios in `tests/api/` and writes Allure results to `allure-results/`. Generate the report with `npm run test:allure`.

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

Generate and open the Allure report:

```bash
npm run test:allure
npm run test:allure:open
```

Failed tests collect screenshots, videos, and traces in `test-results/` as diagnostic evidence. Review the failure in Allure, then open a trace when needed:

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

This repository includes two CI options:

| CI provider    | Configuration                                        | When it runs                                                                                         |
| -------------- | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| GitHub Actions | [.github/workflows/ci.yml](.github/workflows/ci.yml) | Push or pull request to `main`/`develop`, or manual dispatch from the GitHub Actions tab             |
| Jenkins        | [Jenkinsfile](Jenkinsfile)                           | When the Jenkins Pipeline or Multibranch Pipeline job is started; triggers are configured in Jenkins |

### GitHub Actions: `ci.yml`

The workflow runs on GitHub-hosted `ubuntu-latest` runners using Node.js 22, `npm ci`, and an npm dependency cache. Its jobs are chained with `needs`, so a failure blocks the following stages:

1. **Code Quality (`quality`)** — runs TypeScript validation, ESLint, and Prettier checks.
2. **UI Tests (`ui-tests`)** — installs Chromium and its Linux dependencies, then runs `npm run test:ui -- --project=chromium`.
3. **API Tests (`api-tests`)** — runs `npm run test:api`.
4. **Regression Tests (`regression-tests`)** — installs Chromium and runs `npm run test:regression`.
5. **End-to-End Tests (`e2e-tests`)** — installs Chromium and runs `npm run test:e2e`.
6. **Next Pipeline Stage (`next-job`)** — runs only after all quality and test jobs pass; currently it prints a success message and is a placeholder for later automation.

The UI, API, regression, and E2E jobs upload `allure-results/` and `test-results/` as separate GitHub artifacts, even when tests fail. Artifacts are retained for one day. These are raw Allure results and test evidence; the workflow does not generate an Allure HTML report.

#### Set up and run GitHub Actions

1. Push the repository to GitHub. Confirm `.github/workflows/ci.yml` is on the `main` or `develop` branch.
2. If the UI or regression tests require application login, add `TEST_USERNAME` and `TEST_PASSWORD` under **Settings → Secrets and variables → Actions → Secrets**. The workflow passes these secrets only to the relevant test jobs. Never put credentials in the workflow file.
3. Open the repository’s **Actions** tab, choose **Playwright CI**, and select **Run workflow** to start it manually. Pushes and pull requests targeting `main` or `develop` also start it automatically.
4. Review the job logs. For test evidence, open a completed test job and download its artifact (`ui-test-results`, `api-test-results`, `regression-test-results`, or `e2e-test-results`).

`ci.yml` currently sets `UI_BASE_URL` to the OrangeHRM demo URL, `HEADLESS=true`, and `TEST_ENV=qa` in its UI test job. The API job also uses `TEST_ENV=qa`. Change these workflow values if you need to target a different environment, and store any credentials as GitHub Actions secrets.

### Jenkins: `Jenkinsfile`

The declarative pipeline checks out the job’s configured SCM, prints Node/npm/Playwright and operating-system versions, installs locked dependencies with `npm ci`, installs Chromium, and runs:

```bash
npm run test --project=chromium
```

That command runs the tests selected by the configured Chromium Playwright project (UI, integration, E2E, and regression tests); it does not run the API project. Unlike `ci.yml`, the Jenkinsfile does not run the separate quality-check commands or API suite.

The pipeline sets `CI=true`, `TEST_ENV=qa`, `HEADLESS=true`, and the OrangeHRM demo `UI_BASE_URL`. It reads `TEST_USERNAME` and `TEST_PASSWORD` from Jenkins credentials. The pipeline has no trigger configured in the Jenkinsfile itself, so start the job manually or configure a webhook/SCM polling trigger in Jenkins.

#### Set up and run Jenkins

1. Install/enable the **NodeJS**, **JUnit**, and **HTML Publisher** plugins in Jenkins. Pipeline and SCM support must also be available for your job type.
2. Under **Manage Jenkins → Tools**, configure a NodeJS installation named exactly `NodeJS` (case-sensitive), matching `nodejs 'NodeJS'` in the Jenkinsfile. Use Node.js 22 to match GitHub Actions.
3. Add two Jenkins credentials with IDs exactly `TEST_USERNAME` and `TEST_PASSWORD`. Configure each as a **Secret text** credential containing the corresponding value. Do not put credentials in the Jenkinsfile.
4. Create a **Pipeline** job pointing to this Git repository and branch, and set **Script Path** to `Jenkinsfile`. A Multibranch Pipeline can also discover the file from the repository.
5. Make sure the selected agent is a Unix-like system with `sh`, Node.js provided by the configured tool, and the OS libraries required by Chromium. The Jenkinsfile runs `npx playwright install chromium`; if browser launch reports missing system dependencies, install them on the agent or use an agent image that includes Playwright browser dependencies.
6. Select **Build Now** (or use the trigger configured on the job) and inspect the console output.

The `post` section publishes JUnit XML from `test-results/results.xml` and archives `test-results/` (plus `playwright-report/` if present). The current Playwright configuration writes Allure results and JUnit XML, but does not configure a Playwright HTML reporter. Therefore, Jenkins will report that `playwright-report/index.html` was not generated unless you configure that reporter; the HTML Publisher step cannot publish a report that does not exist. Jenkins does not currently archive `allure-results/`.

### Local preflight checks for GitHub Actions

Before running the CI test cases locally, use Node.js 22 and install the locked dependencies from the repository root:

```bash
npm ci
```

The CI quality job runs these checks. They must pass before the Playwright test job runs:

```bash
npm run typecheck
npm run lint
npm run format:check
```

If formatting checks fail, format the workflow file and project, then rerun the checks:

```bash
npx prettier --write .github/workflows/ci.yml
npm run format
```

`npm run format` runs `prettier --write .` for the whole project. Formatting commands modify files; `npm run format:check` only checks formatting, as in CI.

To reproduce the GitHub Actions UI job locally:

```bash
npx playwright install --with-deps chromium
npm run test:ui -- --project=chromium
```

To run other suites locally, use `npm run test:api`, `npm run test:regression`, or `npm run test:e2e`. For an Allure HTML report, run `npm run test:allure` followed by `npm run test:allure:open`.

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
