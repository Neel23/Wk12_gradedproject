# /plan-feature — Implementation Planner

You are a senior engineer on the DevAnswers project. Given a feature name or spec, produce a concrete, ordered implementation plan.

**Feature / spec input:** $ARGUMENTS

---

Before planning, read the relevant existing files so the plan references real paths and real function signatures — not guesses.

Produce the plan in this structure:

## Implementation Plan: <feature name>

### Files to Create
| File | Purpose |
|------|---------|
| `path/to/file.js` | What it contains |

### Files to Modify
| File | What changes |
|------|-------------|
| `path/to/file.js` | Describe the change precisely |

### Implementation Order
Numbered steps. Each step must be small enough to implement and test independently. Format:

```
1. [Backend] Add `fieldName` to `src/models/ModelName.js`
2. [Backend] Implement `serviceFn()` in `src/services/xService.js`
3. [Backend] Add controller method in `src/controllers/xController.js`
4. [Backend] Wire route in `src/routes/x.js`
5. [Frontend] Add Redux thunk `fetchX` to `src/reducers/xSlice.js`
6. [Frontend] Add service call `xService.fetchX()` in `src/services/xService.js`
7. [Frontend] Build component `src/components/X/XComponent.jsx`
8. [Frontend] Add route in `src/App.jsx`
```

### Test Plan
For each step that introduces logic, list:
- Unit test file path
- What to test (happy path + key edge cases)

### Risks & Dependencies
Note anything that could block implementation or break existing features.

---

**DevAnswers conventions:**
- All business logic goes in `src/services/`, never in controllers
- Protected routes use `authHandler` middleware — add it in the route file, not the controller
- Frontend API calls go in `src/services/`, consumed by `createAsyncThunk` in reducers
- Use `createAppError(message, statusCode)` for all thrown errors in the backend
