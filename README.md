# Patient Registration Frontend

A React + TypeScript SPA for registering and browsing patients, built with Vite, React Router, and TanStack Query.

## Running the project

This app expects the backend (separate repo) to be running via `docker compose up --build` there, at `http://localhost:3008`.

```
cp .env.local.example .env.local
```

**With Docker**
```
docker compose up --build
```

**Without Docker** (requires Node ≥20.19 — check with `node -v`; if you're on an older version, e.g. via `nvm install 20 && nvm use 20`):

```
npm install
npm run dev
```

Either way, the dev server starts at `http://localhost:5173`.

### Configuration

The API base URL and access token are read from `VITE_API_URL`/`VITE_API_ACCESS_TOKEN` (see `.env.local`). `.env.local.example` ships with working dummy values matching the backend's defaults, so the app runs out of the box.

## Features

- **Patient list** (`/`) — cards showing each patient's name and document photo, expandable to reveal the rest of their data. Loads incrementally via infinite scroll (`useInfiniteQuery` + an `IntersectionObserver` sentinel) and handles loading/empty states.
- **Add patient** (`/patients/new`) — a form built from scratch (no form library) with field-level validation shown only after a first submit attempt, animated inline error messages, and a modal with animated pending/success/error states for the submission itself. On success, the patient list is automatically refreshed (via query invalidation) and the user is navigated back to it.

## Tech stack

- **React 19** + **TypeScript**, bundled with **Vite**
- **React Router v6** for client-side routing (`src/app/routes.tsx`)
- **TanStack Query v5** for server state (`src/features/patients/hooks.ts`) — caching, infinite pagination, and mutations
- Styling via **CSS Modules**, no UI/component library — components (`Card`, `Button`, `CustomInput`, `Modal`, etc.) are built from scratch on top of plain HTML elements (e.g. `CustomInput` uses a native `<fieldset>`/`<legend>` for its label styling)

## Project structure

```
src/
  app/            App shell, layout (NavBar + <Outlet/>), route definitions
  components/      Reusable, presentational components
  features/patients/  Patient-specific API calls, hooks, types, and pages
  lib/            Generic API client and React Query client setup
```

## Testing

```
npm test
```

Runs the Vitest suite: form-validation rules (`Form.validation.test.ts`) and the API client's request handling, including that it attaches the access token (`apiClient.test.ts`).

## Notes

Requests are authorized with a single static access token (`VITE_API_ACCESS_TOKEN`), attached as a `Bearer` header by `apiFetch`. Since `VITE_*` env vars are baked into the shipped JS bundle, this token is visible to anyone who opens browser devtools — it stops casual/automated traffic from hitting the API directly, but it isn't real per-user security.

For a real production system, I would replace it with proper authentication: a login page, a JWT issued per user session (stored and refreshed instead of a static value), and role-based access on the backend.
