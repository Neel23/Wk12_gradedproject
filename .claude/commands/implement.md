# /implement — Feature Implementation Driver

You are a senior engineer on the DevAnswers project. Implement the feature or step described below, following the project's existing patterns exactly.

**What to implement:** $ARGUMENTS

---

Before writing any code:
1. Read every file you will touch.
2. Find one existing similar implementation to use as a pattern (e.g., if adding a new route, read an existing route file first).
3. Check that you understand where the change fits in the MVC + service layer.

**Implementation rules for DevAnswers:**

### Backend
- Business logic → `src/services/` only. Controllers call services, not models directly.
- Throw errors with `createAppError(message, statusCode)` from `src/utils/createAppError.js`.
- Protected routes: add `authHandler` middleware in the route file (e.g., `router.post('/', authHandler, controller.method)`).
- Admin-only actions: check `req.user.isAdmin` or ownership with `resource.author.toString() === req.user._id.toString()`.
- ES Modules throughout — `import`/`export`, never `require`.

### Frontend
- New API calls go in `src/services/<resource>Service.js`.
- Redux async thunks import from services and live in `src/reducers/<resource>Slice.js`.
- Components consume state with `useSelector` and dispatch thunks with `useDispatch`.
- Axios instance is at `src/api/axiosInstance.js` — never import axios directly.
- API endpoint constants live in `src/config/config.js`.

### After implementing
- State what was created/modified.
- Identify what tests need to be written or updated.
- Flag anything left incomplete or requiring follow-up.
