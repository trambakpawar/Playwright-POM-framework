# Copilot Instructions

## Architecture

- This is a TypeScript Playwright Test framework.
- Test scenarios belong under `tests/ui`, `tests/api`, or `tests/integration`.
- UI interactions belong in `src/pages` and `src/components`.
- API endpoints belong in `src/api`; responses may be validated with Zod schemas in `src/schemas`.
- Shared Playwright resources belong in `src/fixtures/test.fixture.ts`.
- Configuration belongs in `src/config/environment.config.ts`.

## Coding Standards

- Preserve strict TypeScript and avoid `any`.
- Use explicit imports and named types.
- Prefer accessible role and label locators.
- Add assertions to test files, not to page-object constructors.
- Use `test.describe` for grouping and `@smoke`/`@regression` tags in test titles.
- Keep tests independent and parallel-safe.
- Use generated test data or static files; never generate real credentials.
- Dispose API contexts through fixtures.
- Never hardcode secrets or environment-specific values.

## Adding Tests

1. Reuse existing fixtures.
2. Put reusable interaction logic in page/API/component classes.
3. Assert HTTP status, response data, UI state, or URL.
4. Keep setup and cleanup local or in fixtures.
5. Run `npm run typecheck`, `npm run lint`, `npm run format:check`, and the focused test.

## Reporting and CI

- Preserve HTML, Allure, screenshot, video, and trace configuration.
- Preserve package scripts and GitHub Actions so local and CI commands stay consistent.
- Do not modify lock files unless dependencies are intentionally changed.
- Do not commit `node_modules`, `.env`, reports, traces, or generated result directories.
