# Page Objects and Reusable Components

Page objects keep page-specific locators and interactions out of test scenarios. Components encapsulate UI behavior reused across pages.

## UI interaction flow

```mermaid
flowchart LR
    T[Test scenario] --> F[Fixture supplies Page]
    F --> P[Page object defines locators]
    P --> C[Component handles shared UI]
    P --> A[Accessible locator interaction]
    C --> A
    A --> APP[Application page]
    APP --> T
    T --> X[Assert observable result]
```

## Where code belongs

| Code                          | Location                       |
| ----------------------------- | ------------------------------ |
| Page objects                  | `src/pages/`                   |
| Reusable UI components        | `src/components/`              |
| Shared Playwright fixtures    | `src/fixtures/test.fixture.ts` |
| Test scenarios and assertions | `tests/`                       |

`BasePage` in `src/pages/base.page.ts` provides common navigation and page helpers. Extend it for a page that needs those helpers.

## Creating a page object

Create a class with typed locators and focused interaction methods:

```typescript
import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export class ProfilePage extends BasePage {
  readonly saveButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.successMessage = page.getByRole('status');
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }
}
```

Use accessible role, label, and placeholder locators when possible. Keep constructors limited to storing the page and defining locators; do not navigate or run assertions in a constructor.

## Using the page object in a test

Create the page object in the test or expose it through a typed fixture if it is shared by many tests. Keep expected behavior assertions in the test:

```typescript
import { expect } from '@playwright/test';
import { test } from '../../src/fixtures/test.fixture';
import { ProfilePage } from '../../src/pages/profile.page';

test('should save profile changes @smoke', async ({ page }) => {
  const profilePage = new ProfilePage(page);

  await profilePage.save();
  await expect(profilePage.successMessage).toBeVisible();
});
```

Adjust the scenario and locator to the real application. The example page is illustrative and does not exist until you add it.

## Creating a reusable component

Use a component for repeated behavior such as a header, menu, or dialog. Accept a `Page` or a typed `Locator` in its constructor, and keep each method focused. `HeaderComponent` in `src/components/header.component.ts` is an example.

If a new page object or component is broadly reused, add it to the typed `FrameworkFixtures` in `src/fixtures/test.fixture.ts`. Use Playwright's `use` callback for fixture lifecycle, and dispose resources that the fixture itself creates.

## Guidelines

- Keep business intent in test names and assertions.
- Keep locators and reusable interactions in page/component classes.
- Prefer accessible locators over brittle CSS or XPath selectors.
- Use Playwright auto-waiting; avoid fixed sleeps.
- Keep tests independent and safe to run in parallel.
- Avoid oversized base classes and duplicate Playwright features.
- Use explicit imports and concrete TypeScript types; avoid `any`.
- Add a focused test when a change introduces or fixes behavior.
