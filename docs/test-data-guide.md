# Test Data Guide

Test data should make scenarios repeatable without sharing mutable state or embedding secrets in test files.

## Test-data lifecycle

```mermaid
flowchart TD
    A[Choose stable fixture or generate data] --> B[Create test-specific values]
    B --> C[Set up required application state]
    C --> D[Run scenario and assert result]
    D --> E{Did the test create records?}
    E -- Yes --> F[Clean up in teardown or finally]
    E -- No --> G[Finish]
    F --> G
```

## Data sources in this repository

| Source                | Use                                             |
| --------------------- | ----------------------------------------------- |
| `test-data/`          | Stable, non-sensitive JSON examples             |
| `TestDataFactory`     | Generated user data for independent scenarios   |
| Environment variables | URLs, environment selection, and secret values  |
| API setup             | Create scenario-specific records when supported |

## Generate dynamic data

`TestDataFactory.createUser()` in `src/utils/test-data.factory.ts` returns a `UserData` object with generated `name`, `email`, and `username` values:

```typescript
import { TestDataFactory } from '../../src/utils/test-data.factory';

const user = TestDataFactory.createUser();
```

Generate data inside each test or its setup so parallel tests do not mutate a shared record. Keep generated values local to the test and include them in assertions only when useful.

## Use static data

Use JSON files for stable, non-sensitive values that are meaningful to multiple tests. Parse or validate data at the boundary when the consuming code requires a specific shape. Do not place real usernames, passwords, tokens, customer details, or production data in fixtures.

The existing `test-data/users.json` is sample data and contains credential-shaped fields. Treat it as illustrative only; replace those values before adapting it and never use real secrets there.

## Test lifecycle and cleanup

When the target application supports API setup:

1. Create data unique to the test.
2. Run the UI or API behavior under test.
3. Assert the resulting state.
4. Clean up the created record in a `finally` block or fixture teardown where appropriate.

Do not depend on execution order or on data left by another test. Prefer fixtures for setup/teardown that is shared across multiple tests; keep one-off setup local to its test.

## Data safety checklist

- Use generated or explicitly non-sensitive data.
- Never commit secrets or production personal data.
- Avoid shared mutable values between parallel tests.
- Use stable fixtures only for values that should remain fixed.
- Clean up records created during a test when the system permits it.
- Do not include passwords or tokens in logs, screenshots, traces, or reports.
