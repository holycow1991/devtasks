# Devtasks Copilot Instructions

## Project Context
- Stack: Next.js App Router, TypeScript, React 19, React Query, Tailwind v4 (with custom CSS), MSW for browser API mocking.
- Node version: 22.22.1.
- Package manager: npm.

## Architecture and File Organization
- Use the existing feature-first layout under src/features/<feature>/ with folders:
  - api, components, hooks, store, types, utils
- Export public feature APIs from each feature index file (example: src/features/auth/index.ts).
- Keep app routing under src/app and preserve existing route-group organization.

## Next.js App Router Rules
- Default to Server Components.
- Add "use client" only when needed (React hooks like useEffect/useState, browser APIs, event handlers, next/navigation client hooks).
- Do not turn entire layouts into client components unless absolutely necessary.
- Remember route-group folders in parentheses are pathless and do not appear in URL paths.

## Data Fetching and State
- Use React Query for server state.
- Reuse the shared query client/provider in src/app/providers/query.provider.tsx.
- Use centralized keys from src/lib/query-keys.ts for all queries and mutations.
- Use src/lib/api-client.ts for frontend API calls so auth headers and JSON behavior stay consistent.

## Auth and Navigation
- Keep auth guard behavior consistent with src/features/auth/components/auth-guard.tsx.
- For redirect/auth checks, respect server/client boundaries:
  - server-side checks when possible
  - client guard for client-only flows and UX fallback

## MSW Mocking Conventions
- Mock handlers live in src/mocks/handlers and must be wired via src/mocks/handlers/index.ts.
- Browser mocking is controlled by NEXT_PUBLIC_API_MOCKING.
- MSW should run only in development and only when NEXT_PUBLIC_API_MOCKING=enabled.
- When adding new API calls, add or update matching MSW handlers.

## Environment Variables
- Keep local-only values in .env.local.
- Keep .env.example updated when new env vars are introduced.
- Use NEXT_PUBLIC_ prefix only for variables intentionally exposed to client code.

## UI and Styling Guidelines
- Keep the current Jira-like visual language.
- Reuse established CSS variables and jira-* classes in src/app/globals.css before introducing new style systems.
- Avoid introducing Tailwind-specific @theme at-rules in globals.css.
- Ensure responsive behavior for desktop and mobile.

## TypeScript and Code Quality
- Keep strict TypeScript compatibility; avoid any unless justified.
- Prefer small, composable functions and explicit types at API boundaries.
- Preserve existing import alias usage (@/*).
- After meaningful edits, run npm run lint and fix newly introduced issues.

## Change Management
- Make minimal, targeted changes that match existing project patterns.
- Avoid large refactors unless requested.
- Update README when setup/runtime behavior changes (especially env flags and local run instructions).
