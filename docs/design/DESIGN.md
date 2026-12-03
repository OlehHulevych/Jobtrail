# AI Job Tracker: UI design (source of truth)

Prototype: `docs/design/source/AI Job Tracker.html` (bundled, open in a browser to see all screens).
Readable per-screen sources (markup, CSS, sample data, behaviour): `docs/design/screens/`.
Dark variants are the same screens with `theme="dark"`, so they have no separate files.

## Screens

| Screen | File | Route (proposed by prototype links) |
|---|---|---|
| Log in / Register (toggle on one page) | `screens/login.html` | login |
| Board (Kanban) | `screens/board.html` | Board |
| Application detail | `screens/application-detail.html` | Detail |
| Dashboard | `screens/dashboard.html` | Dashboard |
| CV (upload and AI analysis) | `screens/cv.html` | CV (replaces the old Profile page) |
| Components and states | `screens/components-and-states.html` | reference only |
| Design tokens | `screens/design-tokens.html` | reference only |

Logos for the OAuth buttons: `assets/google-logo.png`, `assets/github-logo.png`.

## Principles

Neutral zinc palette, one blue accent for primary actions and active states, red only for errors and destructive actions. Borders always 1px. Controls 40px tall (44px under 768px). Content max width 1040px. Sidebar 232px. Breakpoint 768px. Font: Inter (400 body, 500 labels/buttons, 600 headings/numbers), tabular numbers for stats. Mono: JetBrains Mono (docs only).

## Color tokens (CSS variables, light, dark)

| Token | Light | Dark | Use |
|---|---|---|---|
| bg | #FAFAFA | #09090B | App background |
| surface | #FFFFFF | #18181B | Cards, panels, sidebar, inputs |
| muted | #F4F4F5 | #27272A | Hover fills, tags, skeletons |
| border | #E4E4E7 | #303036 | Card and divider borders |
| border-control | #D4D4D8 | #3F3F46 | Secondary buttons, dashed empties |
| border-strong | #8A8A93 | #71717A | Input borders |
| border-hover | #A1A1AA | #71717A | Card hover border |
| ink | #18181B | #FAFAFA | Primary text |
| ink-muted | #52525B | #A1A1AA | Secondary text |
| ink-subtle | #71717A | #8B8B94 | Dates, placeholders |
| on-accent | #FFFFFF | #FFFFFF | Text on accent/danger fills |
| accent | #2563EB | #2563EB | Primary buttons, focus ring (same in both themes) |
| accent-hover | #1D4ED8 | #1D4ED8 | Primary hover |
| accent-text | #1D4ED8 | #93C5FD | Links, active nav text |
| accent-text-hover | #1E40AF | #BFDBFE | Link hover |
| accent-subtle | #EFF4FF | #172554 | Active nav, drop target |
| danger | #B91C1C | #B91C1C | Destructive fill |
| danger-hover | #991B1B | #991B1B | Destructive hover |
| danger-text | #B91C1C | #F87171 | Error text |
| danger-subtle | #FEF2F2 | #2A1414 | Error banners |
| chart | #3F3F46 | #A1A1AA | Chart bars, progress fill uses ink |
| scrim | rgba(24,24,27,.4) | rgba(0,0,0,.6) | Modal backdrop |
| shadow | rgba(24,24,27,.08) | rgba(0,0,0,.4) | Modal shadow |

## Type

text-3xl 32/40 600 (dashboard stat) · text-2xl 24/32 600 (page title) · text-xl 20/28 600 (section) · text-base 16/24 600 (panel heading) · text-sm 14/20 400-500 (body, inputs, buttons) · 13/18 400 (helper and error text) · text-xs 12/16 400-500 (dates, counts).

## Shape, spacing, focus

- Radius: 6px inputs/buttons/tags, 8px cards/panels/modal. Shadow only on modals: `0 8px 24px var(--shadow)`.
- Spacing: Tailwind 4px scale, even steps (2, 4, 6, 8, 12, 16). Card padding 12px 16px. Panel padding 24px. Page padding 32px 40px (24px 16px on mobile).
- Focus: `outline: 2px solid var(--accent); outline-offset: 2px`. Inputs: accent border plus `0 0 0 3px rgba(37,99,235,.25)`.

## Theme

Root gets `.t-light` or `.t-dark` (prototype) / `.dark` (Tailwind `darkMode: 'class'`). Default follows `prefers-color-scheme`; the sidebar toggle flips it and saves the choice in `localStorage` key `ajt-theme`. Wrap storage access in try/catch.

## Layout shell (all app screens)

Left sidebar 232px: brand "AI Job Tracker", nav (Board, Dashboard, CV; active item uses accent-subtle bg and accent-text), bottom: "Dark mode" toggle, "Log out". Under 768px the sidebar becomes a top horizontal bar (brand hidden). Main area: `padding 32px 40px`, page header (h1 24/32 + subtitle in ink-muted).

## Screen specs (short)

**Login / Register**: centered card, brand above. Title + subtitle switch by mode ("Log in" / "Create your account"). Optional error banner ("Email or password is incorrect. Try again or reset your password."). "Continue with Google" (#1A73E8) and "Continue with GitHub" (#24292F) buttons, divider "or log in with email" / "or sign up with email", Email + Password fields, "Forgot password?" link (login only), "At least 8 characters." hint (register only), full-width primary CTA, switch link at the bottom. Validation: email required + format, password required, min 8 on register.

**Board**: header "Board" + "{n} applications" + primary "Add application". Five columns: Wishlist, Applied, Interview, Offer, Rejected (min width 220px, grid min 1140px, horizontal scroll). Column header: name + count pill. Card: company (600), position (ink-muted), date label (ink-subtle) with prefix per status (Saved / Applied / Updated / Offer / Closed), whole card links to detail. Drag between columns changes status; column highlights accent-subtle with dashed accent border when dragging over; dragged card opacity .45 dashed. Empty column: dashed box "Drag a card here". States: loading (skeleton cards, counts "–"), empty board ("No applications yet" + "Add your first application"). Helper line under board. "Add application" modal (max 480px): Company (required, "Enter a company name."), Position (required, "Enter the position title."), Job ad URL (optional), Status select; Cancel (ghost) + primary submit with spinner "Adding…".

**Application detail**: "Back to board" link, header with company (ink-muted) + position h1, save status text ("All changes saved" / "Unsaved changes" / "Saved just now") and primary "Save changes" (disabled until dirty). Two columns (wrap): left (flex 1 / min 380px) panels "Details" (Company, Status, Position, Job ad URL + open-in-new-tab icon button, Job description textarea 12 rows with helper "Paste the full ad. The AI blocks use this text."), "Notes" (textarea 6 rows, placeholder "Contacts, salary range, follow-up dates…"), then ghost-danger "Delete application" (confirm alertdialog: "Delete this application?", Cancel + danger Delete). Right (flex 1.3 / min 440px) "AI assistant" with three blocks, each with title, description, secondary button (Generate / Generating… / Try again / Regenerate), and states empty / loading (skeleton + text) / error ("Couldn't generate this right now. Check your connection and try again.") / done:
1. Job ad analysis: summary, "Key requirements" list, "Worth noting" list.
2. Skills match (compares the CV with the job ad): big match percentage (e.g. 63%) with "match · 5 of 8 required skills found in your CV", 6px progress bar, line "Compared with cv-frontend-2026.pdf · View CV" (link to the CV page). Two columns (wrap): "Matched (5)" tags (check icon, solid muted) and "Missing (3)" tags (dash, dashed border). Then "What to highlight in your CV for this job": ordered list of 4 suggestions. Block description: "Your CV compared with what this job asks for." Empty text: "Get a match score, matched and missing skills, and what to highlight in your CV." Loading text: "Comparing your CV with the job ad…". If the user has no CV: empty text "Upload your CV first to see how it matches this job." plus a "Go to CV" link, and the Generate button is disabled.
3. Likely interview questions: ordered list of 5; gaps flagged in ink-muted.

**Dashboard**: header + "An overview of your job search." Four stat tiles (Total applications, In progress = Applied + Interview, Interviews, Offers), 32/40 tabular numbers. Panel "Applications by status": horizontal bars per status (96px label, bar 24px high in `--chart` on muted track, 32px right-aligned value). Empty state: "Your numbers will show up here once you add applications." + "Go to board".

**CV**: see the "CV page" section below.

## Component classes (see `components-and-states.html` for every state)

Buttons: primary, secondary, ghost, danger, danger-ghost, small (32px), Google, GitHub; all with hover/focus/disabled/loading. One primary per screen. Icon button 40x40. Input/textarea/select share `.input` (error: danger-text border + message below). Tags: neutral/matched/missing/removable. Count pill. Skeletons pulse 1.4s (disabled under `prefers-reduced-motion`). Spinner 0.8s.

## Accessibility notes from the design

Contrast values are documented in `design-tokens.html`. Matched vs missing tags differ by icon and border style, not only colour. Use `aria-busy`, `aria-live="polite"` on AI blocks, `role="alert"` on errors, `aria-invalid` + `aria-describedby` on invalid inputs, `aria-current="page"` on active nav, dialogs with `aria-modal`.

## Differences between the prototype and this project's stack

- DECIDED: the prototype's Tailwind snippet is v3 (`tailwind.config.js`). The project uses Tailwind v4, so tokens live in `frontend/src/index.css` with `@theme` (same names and values; dark mode via `.dark` class).
- The prototype uses native HTML5 drag and drop. The project stack specifies dnd-kit.
- Prototype data is sample data (14 fake applications, 10 sample skills, canned AI output). Real data comes from the backend.

## CV page (replaces the Profile page)

Source: `screens/cv.html`. The nav item is "CV" (the route name is up to the implementation; the prototype links to `Profile.dc.html`). There is no separate skills list any more: skills come from the CV analysis. One CV per user.

Header: h1 "CV", subtitle "The AI uses your CV to match you with each job ad." Content max width 880px, stacked panels with 16px gap. Panel = surface, 1px border, 8px radius, 24px padding.

States (the prototype has a "cvState" switch):

1. **No CV**: panel with a dashed drop zone (accent-subtle fill and accent border while a file is dragged over). Icon, "No CV yet", "Drag your CV here, or choose a file. PDF or DOCX, up to 5 MB.", primary "Choose file" button (hidden file input, `accept=".pdf,.docx"`). File error banner (role=alert) below: "{name} isn't a PDF or DOCX. Save your CV in one of those formats and try again." or "{name} is {size}. Upload a file up to 5 MB." Then a separator "or" and a secondary button "Paste CV text instead", which opens a "CV text" textarea (10 rows, placeholder "Paste the full text of your CV…", helper "Plain text is fine — formatting doesn't matter." or the character count), with Cancel (ghost) and "Use this text" (secondary). Minimum 200 characters: "Paste your CV text first." / "That looks too short for a CV. Paste the full text (at least 200 characters)." A pasted CV becomes a file named "Pasted CV text" with meta "{n} characters · Added just now".
2. **Uploading**: panel with file icon, file name, "Uploading… {n}%" and a 4px progress bar (accent fill).
3. **Uploaded (ready)**: file panel with icon, file name, meta line ("PDF · 1.2 MB · Uploaded Nov 28"), and on the right ghost "Replace" (file input label), danger-ghost "Delete", primary "Analyse CV". Below it a dashed box: "Your CV is uploaded. Click Analyse CV to get a summary, detected skills, experience highlights, strengths and gaps."
4. **Analysing**: same file panel with the primary button disabled and a spinner, "Analysing…". Below, a panel with "Analysing your CV… this takes a few seconds." and skeleton lines and chips.
5. **Error**: same file panel (button "Try again") and a danger banner: "We couldn't analyse your CV. If it's a scanned image, upload a text-based PDF or DOCX, or paste the text. Then click Try again."
6. **Analysed**: file panel (button "Analyse again") and these panels:
   - "Summary": one paragraph.
   - "Detected skills", with a count on the right ("14 skills") and neutral pills (28px high, 6px radius, muted bg, 1px border, 13/18 500).
   - "Experience highlights": rows "{role} · {company}" with the years on the right and a note below in ink-muted. Sample: Senior Frontend Developer · Brightwave Studio (2023 – now), Frontend Developer · Paperclip Apps (2021 – 2023), Junior Web Developer · Northgate Agency (2020 – 2021).
   - Two panels side by side (auto-fit, min 300px): "Strengths" and "Gaps & suggested improvements", both bulleted lists.

Delete confirmation (alertdialog): title "Delete your CV?", text "{file name} and its analysis will be removed. Skills match on your applications won't work until you add a CV again.", buttons Cancel (ghost) and "Delete CV" (danger).

## Notes and open points about this design version

- DECIDED: the CV page sidebar in the prototype lacks the "Dark mode" toggle, which looks like an omission. The implementation uses the shared sidebar, so the toggle is there.
- The application detail prototype contains logic for a CV chosen per application ("Only for this application", "Default CV from your profile", a requirements coverage list with Covered / Partly / Missing chips, a drop zone), but the page markup does not render it. Treat it as not designed. Only the skills match changes listed above are visible.
- Dark variants of every screen exist in the prototype as the same screens with `theme="dark"`.
