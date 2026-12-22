# Application Onboarding

Use this guide to adapt the framework to another web application while keeping test scenarios and shared automation code separate.

## Onboarding flow

```mermaid
flowchart TD
    A[Collect app URLs, roles, and workflows] --> B[Configure environment]
    B --> C[Adapt page objects and components]
    C --> D[Adapt authentication]
    D --> E[Adapt API clients and schemas]
    E --> F[Add independent test scenarios]
    F --> G[Run quality checks and focused tests]
    G --> H{Checks pass?}
    H -- No --> C
    H -- Yes --> I[Review reports and configure CI]
```

## 1. Collect application details

Before changing code, identify:

| Information          | Examples                                          |
| -------------------- | ------------------------------------------------- |
| UI and API base URLs | QA, staging, or development URLs                  |
| Authentication       | Username/password, SSO, or API token              |
| User roles           | Administrator, manager, read-only                 |
| Critical workflows   | Login, search, create, update                     |
| Test data            | Required fields, uniqueness rules, cleanup        |
| Target browsers      | Only projects enabled in Playwright configuration |

Use a dedicated non-production test account and non-sensitive data.

## 2. Configure the environment

Copy the example environment file for local use:

```bash
cp .env.example .env
```

Set values appropriate for the target application:

```dotenv
UI_BASE_URL=https://qa.example.com
API_BASE_URL=https://api-qa.example.com
TEST_ENV=qa
TEST_USERNAME=
TEST_PASSWORD=
API_TOKEN=
HEADLESS=true
LOG_LEVEL=info
```

`src/config/environment.config.ts` validates the URLs, environment name, log level, and `HEADLESS` value. Supported `TEST_ENV` values are `dev`, `qa`, `staging`, and `prod`. Credentials and tokens are optional to the schema but may be required by tests. Never commit `.env` or real credentials.

For CI, configure secrets in the CI provider rather than adding credentials to YAML or the Jenkinsfile. See [Authentication](./authentication.md) and the [README CI/CD section](../README.md#23-cicd-integration).

## 3. Adapt page objects and components

Update the page objects in `src/pages/` with application-specific interactions and accessible locators. Put repeated UI behavior in `src/components/`. The existing `LoginPage` and `DirectoryPage` demonstrate the repository's conventions.

Prefer role, label, and placeholder locators:

```typescript
page.getByRole('button', { name: 'Save' });
page.getByLabel('Employee name');
```

Keep selectors and interactions out of test specifications unless they are truly one-off. See the [Page Object Guide](./page-object-guide.md).

## 4. Adapt authentication

If the application requires login, update `LoginPage` and `tests/auth.setup.ts` to perform the real login flow and verify that it succeeded. The configured Chromium project reuses `playwright/.auth/user.json` when both UI credentials are provided. See [Authentication](./authentication.md) for the setup and storage-state behavior.

## 5. Adapt API access and response contracts

Update endpoint methods under `src/api/` and the Zod schemas under `src/schemas/` to match the target API. `ApiClient` provides common HTTP methods; endpoint classes such as `UsersApi` contain application-specific paths and request types. The shared fixture creates and disposes the `APIRequestContext`.

Add API scenarios under `tests/api/` and integration scenarios under `tests/integration/` when those suites are part of the application. The repository currently has API client and schema examples; add `.spec.ts` files to create executable scenarios for the new application. See [API Automation](./api-automation.md).

## 6. Add and validate tests

Organize test files by behavior under `tests/ui/`, `tests/api/`, or `tests/integration/`. Keep test data isolated and clean up records created by a scenario where the API supports it.

Install dependencies and browsers, then run quality checks and the relevant test:

```bash
npm ci
npx playwright install
npm run typecheck
npm run lint
npm run format:check
npm run test:ui -- --project=chromium
```

Use `npm run test:api` or another suite script after adding tests in that suite. Check `playwright.config.ts` for project matching and browser enablement; a package script does not create test files.

## Onboarding checklist

- [ ] Confirm UI/API URLs and access from local and CI agents.
- [ ] Configure non-production credentials as local environment values or CI secrets.
- [ ] Update page objects, components, API endpoints, and schemas.
- [ ] Add independent tests and appropriate setup/cleanup.
- [ ] Run typecheck, lint, formatting, and focused tests.
- [ ] Review reports and verify generated files are ignored by Git.
