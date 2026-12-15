# Progress log

Keep this short. Update it at the end of each step so the next session knows where things stand.

## Current state (2026-12-01)

- Backend: exists (Spring Boot, AI analysis, CI workflow `backend.yml`). See `git log`.
- Frontend: Vite + React + TypeScript + Tailwind v4 in `frontend/`. All screens in the design are built with sample data and local state only (no API calls, no auth, no React Query use yet): login, board, application detail, dashboard, CV, 404.
- Design: saved in `docs/design/` (see `docs/design/DESIGN.md`). The latest version replaces the Profile page with a CV page.

## Done

- Saved the UI design prototype and extracted specs (2026-11-30).
- Design tokens added to `frontend/src/index.css` with Tailwind v4 `@theme` (2026-12-01). Scaffold CSS removed from `index.css`; `App.css` untouched.
- Routes set up in `frontend/src/App.tsx` (`/login`, `/` → `/board`, `/board`, `/applications/:id`, `/dashboard`, later `/cv`), placeholder pages in `src/pages/`, `AppLayout` renders only `<Outlet />` (no sidebar yet, no auth guard) (2026-12-01).
- Sidebar layout built: `layouts/AppLayout.tsx`, `components/Sidebar.tsx`, `hooks/useTheme.ts` (dark mode toggle saved in `localStorage` `ajt-theme`; becomes a top bar under 768px) (2026-12-01).
- Login page built (`pages/LoginPage.tsx`, login/register toggle, validation, theme toggle). No API yet: valid submit and the Google/GitHub buttons just go to `/board`; error banner from the design not added (nothing triggers it) (2026-12-01).
- Board step 1 (static board) built: `pages/BoardPage.tsx`, `components/board/`, `types/application.ts`, `data/sampleApplications.ts` (hardcoded sample data). Loading and empty states are rendered but `isLoading` is a constant `false`. "Add application" buttons do nothing yet. Step 2: dnd-kit drag and drop. Step 3: add-application modal (2026-12-01).
- Board step 2 done: dnd-kit drag and drop between columns (mouse, touch, keyboard Space), status and date update in local state only; column highlights on drag over (2026-12-01).
- Board step 3 done: add-application modal (`components/board/AddApplicationModal.tsx`), validation, 700 ms fake save, new card added to local state; `Application` type got optional `url` (2026-12-01).
- Detail page step 1 done: `pages/ApplicationDetailPage.tsx` (loads sample data by `:id`, "not found" state, Details and Notes panels, dirty tracking, Save status, Delete with `components/detail/DeleteApplicationDialog.tsx`). Save and delete are local only (delete just goes to `/board`). `Application` got optional `description` and `notes`; only sample id 9 has them. Step 2: AI assistant blocks (2026-12-01).
- Detail page step 2 done: `components/detail/AiAssistant.tsx` (3 blocks: analysis, skills match, interview questions; Generate shows loading for 1.6 s, then canned Atlas Robotics output for any application; error state is rendered but nothing triggers it yet) (2026-12-01).
- Dashboard page built (`pages/DashboardPage.tsx`): 4 stat tiles, bar chart by status, empty state (2026-12-01).
- 404 page built (`pages/NotFoundPage.tsx`, catch-all route `*` outside the sidebar layout). No design existed for it; built from existing patterns (2026-12-01).
- CV page built (step 1 of the CV split): `pages/CvPage.tsx`, `components/cv/` (drop zone with paste-text option, analysis result, delete dialog), `types/cv.ts`. Replaces the Profile page: route `/cv`, nav item "CV", `ProfilePage.tsx` removed. All states work with sample data (no CV, uploading, ready, analysing, analysed, error banner built but nothing triggers it). Dark mode toggle stays in the shared sidebar, so the CV page has it too (2026-12-01).
- Detail page, step 2 of the CV split: Skills match block now compares the CV with the job ad (match percentage, matched/missing columns, "What to highlight in your CV"), plus the new texts and links to `/cv` in `components/detail/AiAssistant.tsx`. The no-CV state (message, "Go to CV" link, disabled Generate) is shown when the user has no CV (it first used a constant `HAS_CV`; now it reads the real CV through `getCv()`) (2026-12-01).
- Auth (login and register) wired to the backend: `src/api/client.ts` (axios, `VITE_API_URL`), `src/api/auth.ts` (login, register, tokens in `localStorage`), `pages/LoginPage.tsx` (Name field in register mode, error banner, submit loading). Register calls `/api/auth/register` then `/api/auth/login`. (2026-12-02).
- Google sign-in: `components/GoogleSignInButton.tsx` loads Google's script and renders Google's own button (not the design's custom button, since an ID token needs it); login mode calls `/api/auth/google/login`, register mode `/api/auth/google/register` then login. Needs `VITE_GOOGLE_CLIENT_ID` in `frontend/.env`. GitHub button still just links to `/board` (2026-12-02).
- GitHub sign-in: the button redirects to GitHub (state check, mode saved in `sessionStorage`); `pages/GithubCallbackPage.tsx` (route `/auth/github/callback`) sends the code to `/api/auth/github/login` (login mode) or `/register` then login (register mode). Needs `VITE_GITHUB_CLIENT_ID` (2026-12-02).

- CV review endpoint: `POST /api/cv/{id}/analysis` (summary, skills, experience, strengths, gaps; one saved review per CV, replaced on re-run; `insights/`, migration `V10__create_cv_reviews.sql`, prompt `cv-review.st`). The CV page is not connected to the backend yet (2026-12-03).
- CV page connected to upload and review (`api/cv.ts`; `api/client.ts` now sends the access token except to `/api/auth/`). Still open: DOCX and pasted text are offered in the UI but not supported by the backend (2026-12-03).
- CV get and delete: `GET /api/cv/file` (latest upload, 204 if none), `DELETE /api/cv/file` (all of the user's uploads and their files; analyses cascade). CV page loads and deletes through them. The saved review is loaded through `GET /api/cv/{id}/analysis` (204 if none) (2026-12-03).
- Board connected to `/api/applications` (`api/applications.ts`): list, add (Wishlist or Applied only), drag to change status (backend rules; a refused move returns the card). Cards show "Saved" (Wishlist) or "Applied" dates; withdrawn ones are hidden (2026-12-03).
- Application page connected to `/api/applications/{id}`: load, save (details, then status if changed) and delete. Notes are not saved (the page says so). (2026-12-03).
- Skills match connected: `POST /api/cv/analysis` with the latest CV, saved result read through `GET /api/cv/analysis?applicationId=&cvId=` (204 if none). Suggestions are now stored one per line. Shows the backend's `matchScore` (2026-12-03).
- Dashboard connected to `/api/applications` through `listApplications()`: loading and error states added, withdrawn applications are not counted (same as the board). `sampleApplications` is no longer used by the dashboard (2026-12-15).
- Auth guard: `components/RequireAuth.tsx` wraps `AppLayout` in `App.tsx`; no access token in `localStorage` redirects to `/login`. It only checks that a token exists, so an expired token still gets in and requests fail with 401. (2026-12-15).
- Logout: `logout()` in `api/auth.ts` clears both tokens, then calls `POST /api/auth/logout` with the refresh token (a failed request is ignored, so the user is always logged out on the frontend). The sidebar "Log out" is now a button that calls it and goes to `/login` (2026-12-15).
- Token refresh: `GlobalExceptionHandler` now returns 401 for an invalid or expired JWT (before, the request ended without a clear status). `api/client.ts` has a response interceptor: on 401 it calls `/api/auth/refresh`, saves the new tokens and retries the request once; parallel requests share one refresh; if the refresh fails it clears the tokens and goes to `/login`. Not tested against a running backend (2026-12-15).
- Job ad analysis connected: `api/jobAnalysis.ts` calls `POST /api/applications/{id}/analysis`; the block in `AiAssistant.tsx` shows summary, seniority, key requirements, responsibilities, nice to have and "Worth noting" (= `redFlags`); empty lists are hidden. Generate is disabled without a saved job description. The backend has no `GET` for a saved analysis, so the result is lost on reload. Not tested against a running backend (2026-12-15).
- Interview questions connected: `api/interviewQuestions.ts` calls `POST /api/applications/{id}/interview-questions`; the block in `AiAssistant.tsx` lists the questions with their category (Technical, Experience, General). Generate is disabled without a saved job description. The backend doesn't save the questions and has no `GET`, so they are lost on reload. The fake timers were removed. Not tested against a running backend (2026-12-15).
- Clearing URL and job description: `JobApplication.editDetails` now keeps the old value only when the new one is null; a blank string clears the field (set to null). Frontend unchanged (it already sends `""`). `JobApplicationTest` passes; no new test added; not tried in the browser (2026-12-15).

## Open decisions

- None recorded.
