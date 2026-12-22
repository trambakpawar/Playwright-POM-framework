# Framework Design Decisions

## Decision map

```mermaid
flowchart LR
    A[Browser and API automation] --> B[Playwright Test]
    C[Maintainable test code] --> D[TypeScript and Page Objects]
    E[Reusable lifecycle setup] --> F[Typed Playwright fixtures]
    G[Consistent request behavior] --> H[API client classes]
    I[Runtime response contracts] --> J[Zod schemas]
    K[Readable test reports] --> L[Allure and JUnit]
    M[Environment portability] --> N[Validated environment variables]
```

## Why Playwright Test?

Playwright Test provides browser automation, test isolation, fixtures, parallel execution, retries, and reporting in one integrated solution.

## Why TypeScript?

TypeScript provides static typing, improved editor support, safer refactoring, and clearer contracts.

## Why the Page Object Model?

Page objects encapsulate page-specific interactions and make business test scenarios easier to understand. This repository places page classes in `src/pages/` and reusable UI elements in `src/components/`.

## Why custom fixtures?

Fixtures provide dependency injection and lifecycle management without repeating setup logic in every test. `src/fixtures/test.fixture.ts` exposes the configured page objects, API context, and API endpoint wrapper.

## Why API client classes?

API clients centralize endpoint interactions and reduce duplicated request code. The shared `ApiClient` provides common HTTP methods, while `UsersApi` provides user-specific operations.

## Why Zod?

Zod enables runtime validation of API response structures. The user response contract is defined in `src/schemas/user.schema.ts`.

## Why Allure?

Allure is the configured Playwright reporter for local and CI runs. JUnit XML is also configured for test result integration. Screenshots, videos, and traces remain available as failure evidence.

## Why environment variables?

Environment-based configuration allows the same framework to target multiple application environments without modifying test scripts. `src/config/environment.config.ts` validates values with Zod and provides defaults for the demo UI and API.
