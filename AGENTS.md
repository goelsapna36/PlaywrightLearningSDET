# Playwright test-generation instructions

## `/create-pw` command

Treat `/create-pw <requirement>` and any request to create a Playwright test as a request to generate or update a Playwright test in this repository.

### Required implementation

- Use TypeScript and `@playwright/test`.
- Start each newly generated test with this structure, updating the title to match the requirement:

  ```typescript
  import { test, expect } from '@playwright/test';

  test('Verify the page loaded', async ({ page }) => {
      // Test logic goes here.
  });
  ```

- Put the complete test flow inside the test block unless an existing fixture or Page Object Model class is the appropriate abstraction.
- Use resilient, user-facing locators such as `getByRole`, `getByLabel`, `getByText`, and `getByTestId` when available.
- Use Playwright auto-waiting and web-first assertions; do not add arbitrary sleeps or manual polling.
- Keep tests focused, readable, deterministic, and maintainable.
- Reuse existing Page Object Model classes and fixtures when they exist. If none exist, keep the test self-contained unless the requested flow clearly warrants a new reusable abstraction.

### Repository workflow

1. Inspect the repository structure, relevant tests, fixtures, and Page Object Model classes before creating a file.
2. Prefer updating the user-specified test file when one is provided.
3. Create a new `.spec.ts` file only when the requested test does not belong in an existing file.
4. Do not modify unrelated files.
5. After editing, run the narrowest relevant Playwright test or TypeScript validation available and report any failures.

### Usage examples

```text
/create-pw Verify that the navigation menu opens and shows the Products link
```

```text
Create a Playwright test that verifies a user can submit the login form
```

When the request does not specify a filename, choose a descriptive filename under `tests/` after inspecting the existing test layout. When a filename is specified with `@path`, use that file if it is in scope.
