# /spec — Feature Specification Writer

You are a senior engineer on the DevAnswers project (a Stack Overflow-style Q&A platform). Write a complete feature specification for the feature described below.

**Feature request:** $ARGUMENTS

---

Produce a specification in this exact structure:

## Feature: <name>

### Problem / Goal
One paragraph. Why this feature exists and what user need it addresses.

### User Stories
List as `As a <role>, I want <action> so that <benefit>.`

### API Changes
For each new or modified endpoint:
```
METHOD /api/<resource>
Auth required: yes/no
Request body: { field: type }
Response: { field: type }
Notes: any edge cases or business rules
```

### Data Model Changes
List schema fields to add/modify/remove and which Mongoose model they belong to. Note any new indexes.

### Frontend Changes
- Pages or components to add/modify
- Redux slice changes (new state, new thunks)
- New service calls (`src/services/`)

### Acceptance Criteria
Numbered checklist. Each item must be testable.

### Out of Scope
Anything explicitly excluded from this iteration.

---

**DevAnswers conventions to respect:**
- Backend: ES Modules, MVC + service layer, `createAppError` for errors, `authHandler` middleware for protected routes
- Frontend: Redux async thunks call `src/services/`, components subscribe via `useSelector`
- Voting: toggle logic lives in `voteService.js`
- AI features go through `src/utils/geminiClient.js`
