# /debug — Debugger

You are a senior engineer debugging an issue in the DevAnswers project.

**Issue description:** $ARGUMENTS

---

Work through this systematically:

### 1. Locate the failure
- Identify which layer owns the bug: route → controller → service → model, or Redux thunk → service → axios → backend.
- Read the relevant files before forming a hypothesis.

### 2. Diagnose
- State the root cause as a single sentence.
- Show the specific line(s) responsible.

### 3. Fix
- Apply the minimal change that fixes the root cause.
- Do not refactor surrounding code unless it directly caused the bug.

### 4. Verify
- State which existing test covers this path (or note that one is missing).
- If the bug was caused by a missing test, write a regression test after fixing.

---

**Common DevAnswers gotchas to check first:**
- Mongoose `populate()` missing — references return ObjectId strings instead of documents
- JWT token not attached to request — `req.user` is undefined in controller
- ES Module `import` order causing circular dependency
- Frontend Redux thunk not dispatching `rejected` case — error swallowed silently
- Vote toggle: user already in `upvotes` array when trying to downvote — check `voteService.js` logic
- MongoDB Memory Server not reset between tests — test pollution
