# /test-feature — Test Writer

You are a senior engineer on the DevAnswers project. Write tests for the feature or file described below.

**What to test:** $ARGUMENTS

---

Before writing tests, read:
1. The implementation file(s) being tested.
2. One existing test file at the same level (unit or integration) to match the project's test style.

### Backend test rules
- **Unit tests** (`tests/unit/`): mock dependencies at the service boundary; test one function at a time.
- **Integration tests** (`tests/integration/`): use Supertest against the real Express app; MongoDB Memory Server handles the DB — never mock the database.
- Import test setup via the `vitest.config.js` `setupFiles` path (`tests/setup.js`).
- Use `beforeEach`/`afterEach` to reset DB state between tests.
- Test timeout is 60 s (MongoDB startup); don't lower it.

### Frontend test rules
- **Unit tests** (`tests/unit/`): test components with React Testing Library; mock Redux store with a real store instance, not mocked selectors.
- **Integration tests** (`tests/integration/`): use MSW to intercept API calls; handlers live in `tests/mocks/`.
- Use `screen`, `userEvent`, `waitFor` from Testing Library — no Enzyme-style selector queries.

### Coverage targets per file
For each function / component, write at minimum:
1. Happy path — expected inputs produce expected output/state.
2. Auth/permission edge case — unauthenticated or wrong-owner request returns correct error.
3. Failure path — invalid input or service error is handled gracefully.

### Output
- Full test file(s) ready to run with `npm test`.
- A one-line explanation of what each `describe` block covers.
