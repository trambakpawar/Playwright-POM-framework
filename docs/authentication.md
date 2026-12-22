# Authentication and User Management

This framework supports optional UI credentials and an optional API bearer token. Use test-only accounts, store secrets outside source control, and avoid logging sensitive values.

## Authentication flow

```mermaid
flowchart TD
    A[Load validated environment] --> B{Username and password set?}
    B -- No --> C[Skip UI setup; use no saved auth state]
    B -- Yes --> D[Run setup project]
    D --> E[LoginPage submits credentials]
    E --> F{Login succeeds?}
    F -- No --> G[Fail setup and inspect login configuration]
    F -- Yes --> H[Save playwright/.auth/user.json]
    H --> I[Chromium project reuses storage state]
    J[API_TOKEN configured?] --> K[Add bearer header to API context]
    J --> L[Use API context without bearer header]
```

## Environment variables

| Variable        | Purpose                   | Required by schema |
| --------------- | ------------------------- | ------------------ |
| `TEST_USERNAME` | UI login username         | No                 |
| `TEST_PASSWORD` | UI login password         | No                 |
| `API_TOKEN`     | Optional API bearer token | No                 |

The UI/API URLs and `HEADLESS` setting are documented in [Application Onboarding](./application-onboarding.md). For local runs, place values in `.env`, which is ignored by Git. For CI, configure the corresponding secret in GitHub Actions or Jenkins.

## UI authentication setup

`tests/auth.setup.ts` reads the credentials through `src/config/environment.config.ts`, opens the login page, logs in, verifies success, and writes browser storage state to:

```text
playwright/.auth/user.json
```

In `playwright.config.ts`, the Chromium project depends on the `setup` project only when both `TEST_USERNAME` and `TEST_PASSWORD` are set. The saved state is then used for Chromium tests. When either value is missing, the setup test is skipped and no authenticated storage state is configured.

The storage-state file can contain cookies or tokens. Keep it out of Git and do not upload it as a public CI artifact. The repository's `.gitignore` excludes authentication state.

## Updating the login flow

When adapting the framework to a different application:

1. Update `src/pages/login.page.ts` locators and login interactions.
2. Update the navigation and success checks in `tests/auth.setup.ts`.
3. Use a dedicated test account with only the permissions needed by the tests.
4. Verify the setup locally using the same environment variables used in CI.

Do not put assertions in a page-object constructor. Verify authentication from the setup/test flow or a page-object method used explicitly by that flow.

## API authentication

`src/fixtures/test.fixture.ts` builds the API request context with an `Accept: application/json` header. If `API_TOKEN` is configured, it adds:

```http
Authorization: Bearer <token>
```

The fixture disposes the `APIRequestContext` after use. Reuse this fixture rather than creating unmanaged API contexts in individual tests.

## Multiple users and roles

The current setup creates one authenticated state at `playwright/.auth/user.json`; it does not provide preconfigured multi-role fixtures. For scenarios requiring different roles, create separately named storage states and setup flows, keep the files ignored, and use an isolated browser context per role. Do not share mutable account state across parallel tests.

## Secret handling checklist

- Never commit `.env`, storage-state files, passwords, API tokens, or real user data.
- Configure credentials as CI secrets, not workflow or pipeline literals.
- Use non-production accounts and least-privilege access.
- Do not print secret values in logs or attach them to test reports.
- Rotate credentials if they are exposed.
