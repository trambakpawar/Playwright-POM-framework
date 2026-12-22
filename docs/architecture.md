# Framework Architecture

This framework uses a layered architecture that separates business test scenarios from framework infrastructure.

## Architecture flow

```mermaid
flowchart TD
    T[Test scenario] --> F[Typed fixture]
    F --> UI[Page object or UI component]
    F --> API[API client]
    UI --> P[Playwright page and browser]
    API --> R[Playwright API request context]
    P --> APP[Application under test]
    R --> APP
    APP --> A[Assertions in tests]
    A --> D[Allure, JUnit, and failure evidence]
```

## Layers

### 1. Test layer

Contains UI, API, and integration test scenarios. Tests should focus on business behavior rather than implementation details.

### 2. Fixture layer

Provides reusable test dependencies, including page objects, API clients, and browser-managed resources.

### 3. UI layer

Contains page objects and reusable component objects.

### 4. API layer

Contains reusable HTTP client operations and application-specific endpoint classes.

### 5. Utility layer

Contains logging, test-data generation, and common utilities.

### 6. Configuration layer

Controls target environment and test execution configuration.

## Design goals

- Maintainability
- Scalability
- Test isolation
- Reusability
- Parallel execution
- Clear separation of responsibilities

## Execution flow

```text
Test scenario
  -> Fixture initialization
  -> Page/API interaction
  -> Assertions
  -> Diagnostics
  -> Reporting
```

## Repository mapping

| Layer                    | Location          |
| ------------------------ | ----------------- |
| Tests                    | `tests/`          |
| Fixtures                 | `src/fixtures/`   |
| Pages                    | `src/pages/`      |
| Components               | `src/components/` |
| API client and endpoints | `src/api/`        |
| Runtime response schemas | `src/schemas/`    |
| Configuration            | `src/config/`     |
| Utilities                | `src/utils/`      |
