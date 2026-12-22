# API Automation

API endpoint wrappers and response schemas live under `src/api/` and `src/schemas/`. Shared request setup and cleanup are provided by `src/fixtures/test.fixture.ts`.

## API request flow

```mermaid
flowchart LR
    T[API test] --> F[usersApi fixture]
    F --> C[APIRequestContext]
    C --> H[Base URL and optional auth header]
    H --> E[UsersApi endpoint method]
    E --> S[HTTP response]
    S --> Z[Zod schema validation]
    Z --> A[Assertions in the test]
```

## Existing API support

- `ApiClient` provides `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`.
- `UsersApi` provides user-specific operations.
- `userSchema` in `src/schemas/user.schema.ts` validates the user response shape.
- The `usersApi` fixture uses an `APIRequestContext` with `API_BASE_URL` and disposes it after use.
- If configured, `API_TOKEN` is sent as a bearer token.

The repository currently contains these API helpers, but does not include API `.spec.ts` files. Add test files under `tests/api/` to make the API suite executable.

## Adding an endpoint

Add an endpoint method to an appropriate class in `src/api/`. Reuse `ApiClient` rather than duplicating request setup. Give request/response data concrete types and add or update a Zod schema in `src/schemas/` when a response contract should be validated.

## Example API test

Create `tests/api/user-read.spec.ts`:

```typescript
import { expect, test } from '../../src/fixtures/test.fixture';
import { userSchema } from '../../src/schemas/user.schema';

test('should retrieve a user @smoke', async ({ usersApi }) => {
  const response = await usersApi.getUser(1);

  expect(response.status()).toBe(200);
  const user = userSchema.parse(await response.json());
  expect(user.id).toBe(1);
});
```

This example assumes the configured API returns the schema represented by `userSchema`. Update the endpoint, assertions, and schema for a different API. A schema parse failure is a test failure and should be investigated rather than suppressed.

## Running API tests

The package script is:

```bash
npm run test:api
```

Playwright selects API tests using the `api` project in `playwright.config.ts`, which matches `tests/api/*.spec.ts`. Ensure that directory contains at least one test before expecting a test run.

## Good practices

- Assert the HTTP status and relevant response fields.
- Validate response contracts with the corresponding Zod schema where appropriate.
- Cover positive, negative, and boundary behavior.
- Keep test data independent and clean up created resources when supported.
- Reuse the shared `usersApi` fixture; do not leak request contexts.
- Configure API URLs and tokens through environment variables or CI secrets.
- Avoid logging credentials, authorization headers, or sensitive response data.
