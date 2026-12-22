# Coding Standards

Follow these conventions when extending the framework. Run the project's checks before submitting changes.

## Contribution workflow

```mermaid
flowchart LR
    A[Make a focused change] --> B[Add or update a test]
    B --> C[Run typecheck, lint, and format checks]
    C --> D[Run the focused test]
    D --> E{All checks pass?}
    E -- No --> A
    E -- Yes --> F[Review diff for secrets and generated files]
    F --> G[Open pull request]
```

## TypeScript

- Keep strict TypeScript enabled and use explicit imports and named types.
- Avoid `any`; model data with interfaces, types, or validated schemas.
- Prefer simple, typed helpers over unnecessary abstractions or unsafe casts.
- Surface invalid configuration and test failures rather than silently defaulting or swallowing errors.

## Tests

- Place test scenarios under `tests/ui/`, `tests/api/`, or `tests/integration/` according to behavior.
- Use the shared fixtures from `src/fixtures/test.fixture.ts` where they provide the required resources.
- Group related cases with `test.describe()` and add `@smoke` or `@regression` tags when appropriate.
- Assert observable outcomes in tests, keep tests independent, and make them safe for parallel execution.
- Use generated or stable non-sensitive test data; clean up records created by a test where supported.

## Page objects and API classes

- Keep UI locators and interactions in `src/pages/` and reusable UI behavior in `src/components/`.
- Prefer accessible role, label, and placeholder locators.
- Keep endpoint methods in `src/api/` and response contracts in `src/schemas/`.
- Keep constructors focused on initializing dependencies and locators; avoid performing navigation or assertions during construction.
- Reuse Playwright auto-waiting and web-first assertions; avoid arbitrary fixed waits.

## Configuration and security

- Keep environment parsing in `src/config/environment.config.ts`.
- Configure environment-specific URLs and credentials outside source code.
- Never commit `.env`, tokens, passwords, authentication storage state, generated reports, or test-result directories.
- Do not log secrets or attach them to reports.

## Naming

| Item                  | Convention                  | Example               |
| --------------------- | --------------------------- | --------------------- |
| Classes               | PascalCase                  | `LoginPage`           |
| Methods and variables | camelCase                   | `getUser`             |
| Page objects          | descriptive `.page.ts`      | `login.page.ts`       |
| Components            | descriptive `.component.ts` | `header.component.ts` |
| API classes           | descriptive `.api.ts`       | `users.api.ts`        |
| Schemas               | descriptive `.schema.ts`    | `user.schema.ts`      |
| Tests                 | descriptive `.spec.ts`      | `directory.spec.ts`   |

## Validation

Run from the repository root:

```bash
npm run typecheck
npm run lint
npm run format:check
npx playwright test --list
```

Then run the focused test or suite affected by the change. See the [Execution Guide](./execution-guide.md) for available commands.
