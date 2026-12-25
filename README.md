# IEEE Student Branch SDBC — Frontend

A polished, **frontend-only** React + TypeScript + Vite + Tailwind CSS v4 website for **IEEE Student Branch SDBC** at **Sushila Devi Bansal College, Indore** (`STB02821A` · IEEE Madhya Pradesh Section · Region 10).

> **Note:** No backend, database, or server API is included. Event RSVPs, bookmarks, membership interest tickets, newsletter signups, and dark/light theme preference persist client-side in `localStorage`. Editable sample entries live in [`src/data/branchData.ts`](src/data/branchData.ts).

## Site Pages

- **Home** (`/`) — IEEE Navy hero with wedge accent, flagship event spotlight card, affiliation bar, About Branch split, filterable events, 5 technical tracks grid, ICMICPS research spotlight, captioned imagery placeholder gallery lightbox, position holders preview, and Join IEEE CTA.
- **Official IEEE Brand Alignment** — Follows [brand-experience.ieee.org](https://brand-experience.ieee.org/guidelines/digital/style-guide/branding-visual-elements/): IEEE Blue `#00629B` (PMS 3015 C), Dark Blue `#002855` (PMS 295 C), Process Cyan `#00B5E2`, Cool Gray `#75787B`, `Open Sans` (`≥15px`, `1.5+` line-height), top IEEE meta-nav bar, footer policy links, subtle wedge accents, and non-kite typographic wordmark.
- **No Generated Images** — Every visual slot uses the reusable `ImagePlaceholder` component displaying IEEE's 6 imagery pillars (`People`, `Technology`, `Knowledge`, `Connections`, `Global`, `Historical`), recommended dimensions, and captions ready for real branch photos.
- **Event** (`/event`) — Searchable event hub with `All` / `Upcoming` / `Past` / `Saved` / `My RSVPs` tabs, Grid/Agenda toggle, detail modal, local RSVP pass generator, and `.ics` calendar export.
- **Newsletter** (`/newsletter`) — Featured latest edition, interactive multi-section reader modal, print/PDF action, year-filtered archive, and local mailing list signup.
- **Members** (`/members`) — Membership snapshot, department distribution breakdown, and searchable/filterable member directory (`Grid` / `Table` view).
- **Position holders** (`/position-holders`) — Faculty advisors and Executive Committee cards with `2026–27 (Current)` / `2025–26 (Past)` tenure toggle and group filters.
- **Contact** (`/contact`) — SDBC Indore campus address (`Umaria, A. B. Road, Near Rau, Indore – 453331`), office hours, map link, and validated inquiry form.
- **About Branch** (`/about-branch`) — IEEE hierarchy (`Global → Region 10 → MP Section → STB02821A`), mission/vision/values, milestones, technical tracks, and official IEEE portal links.
- **Join IEEE** (`/join-ieee`) — Membership pathways, FAQ accordion, and client-side interest ticket generator.

## Tech Stack & Commands

React 19 · TypeScript · Vite 8 (`base: './'`) · Tailwind CSS v4 · React Router (`HashRouter`) · Framer Motion · Lucide React

```bash
npm install
npm run dev      # Local dev server
npm run build    # Type-check & build production bundle into dist/
npm run preview  # Preview dist/ locally
npm run lint     # Run oxlint checks
```

## Replacing Sample Data

Update [`src/data/branchData.ts`](src/data/branchData.ts) to customize:
- `TEAM_DATA` (current & past position holders)
- `MEMBERS_DATA` & `DEPARTMENT_STATS` (member directory preview)
- `NEWSLETTERS_DATA` (newsletter editions & PDF/article text)
- `EVENTS_DATA` (events, venues, agendas, seat counts)
