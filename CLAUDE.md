# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**DevAnswers** — a Stack Overflow-style Q&A platform. Monorepo with two separate apps:
- `devanswers-backend/` — Express.js REST API with MongoDB
- `devanswers-frontend/` — React + Vite SPA with Redux Toolkit

---

## Commands

### Backend (`devanswers-backend/`)

```bash
npm start          # Production server (node main.js)
npm run dev        # Dev server with nodemon
npm test           # Run all tests (Vitest)
npm run populate   # Seed the database
```

### Frontend (`devanswers-frontend/`)

```bash
npm run dev        # Vite dev server
npm run build      # Production build
npm run lint       # ESLint
npm test           # Run all tests (Vitest)
```

### Running a single test file

```bash
# From the relevant package directory:
npx vitest run tests/unit/services/questionService.test.js
npx vitest run tests/integration/questions.test.js
```

---

## Environment Setup

Copy `devanswers-backend/.env.example` to `.env` and fill in:

| Variable | Notes |
|---|---|
| `PORT` | Default 3000 |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Signing secret |
| `JWT_EXPIRATION` | e.g. `7d` |
| `GEMINI_API_KEY` | Google Gemini API key for AI features |

Frontend's axios instance hardcodes `http://localhost:3000/api` as the base URL (`src/api/axiosInstance.js`).

---

## Architecture

### Backend — MVC + Service Layer

```
main.js → server.js → src/app.js (Express setup)
                    ↓
              routes/index.js
                    ↓
           controllers/ (HTTP layer)
                    ↓
            services/ (business logic)
                    ↓
             models/ (Mongoose schemas)
```

- **Controllers** handle request/response only; all logic lives in services.
- **Middleware**: `authHandler.js` verifies JWT and attaches `req.user`; `errorHandler.js` is the global error handler.
- **Error pattern**: use `createAppError(message, statusCode)` from `src/utils/createAppError.js` to throw consistent errors.
- **AI features**: `src/utils/geminiClient.js` wraps Google Gemini. Used by question improve (`POST /api/questions/improve`) and answer summarize (`POST /api/answers/summarize`).

### Frontend — React + Redux Toolkit

```
App.jsx (React Router)
  → pages/ (route-level components)
    → components/ (reusable UI)
      → reducers/ (Redux slices with async thunks)
        → services/ (axios API calls)
```

- Redux store is in `src/store.js`. Three slices: `userSlice`, `questionSlice`, `themeSlice`.
- API calls live in `src/services/`; slices import these and wrap them in `createAsyncThunk`.
- Axios base instance is `src/api/axiosInstance.js` — attach auth headers there.
- Route constants and API endpoint paths are in `src/config/config.js`.

### Data Models (key relationships)

- `Question` → author (User ref), tags (Tag[] ref), upvotes/downvotes (User[] refs)
- `Answer` → questionId (Question ref), author (User ref), upvotes/downvotes (User[] refs)
- Vote counts are stored as a derived `voteCount` field (upvotes.length − downvotes.length); toggle logic lives in `src/services/voteService.js`.

---

## Testing

### Backend
- Framework: Vitest + Supertest + MongoDB Memory Server (in-memory DB, no real Mongo needed).
- Test setup file: `tests/setup.js` — spins up/tears down the in-memory DB.
- Unit tests mock the service layer; integration tests hit the full Express app.

### Frontend
- Framework: Vitest + React Testing Library + MSW (Mock Service Worker) for API mocking.
- MSW handlers and mock data live in `tests/mocks/`.
- Test environment: jsdom (configured in `vite.config.js`).

---

## Key Conventions

- Backend uses ES Modules (`"type": "module"` in package.json) — use `import`/`export`, not `require`.
- Auth-protected routes require `Authorization: Bearer <token>` header; the middleware populates `req.user`.
- Admin users (`isAdmin: true`) can edit/delete any content; regular users only their own.
- Rate limiting: 100 requests / 15 min per IP (configured in `src/app.js`).
