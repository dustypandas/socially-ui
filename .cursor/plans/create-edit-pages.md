# Create and edit pages (UI first, data later)

Replace the pages-ui create stubs with product editor pages (event create/edit, community create/edit, community questions), wired into existing host/organiser CTAs. UI and navigation first; dummy create/update actions and type-aligned pre-fill come last.

## Status

- [ ] Stage 1: EventEditor shared form, create + edit pages, routes, IndexPage, wire Create event and Edit event CTAs
- [ ] Stage 2: CommunityEditor shared form, create + edit pages, routes, IndexPage, wire Edit community page CTA; remove pages-ui CreatePages stubs
- [ ] Stage 3: Edit community questions page (add/remove, required), route, links from edit community and IndexPage
- [ ] Stage 4: Dummy create/update actions, type-aligned form values, prefill from queries, navigate on success

## Context

Create event/community already exist as UI-only stubs in [`src/pages-ui/CreatePages/`](../../src/pages-ui/CreatePages/). Edit routes do not. Host/organiser menus already label the destinations but only close the overlay.

Work in four stages: event UI, community UI, questions UI, then dummy data. Put pages under `src/pages/` from the start (same grouping as [`src/pages/AuthPages/`](../../src/pages/AuthPages/)) so stage 4 does not move files. Delete the `pages-ui` stubs once the product pages own the routes.

```mermaid
flowchart LR
  communityPage[CommunityPage organiser]
  eventPage[EventPage host]
  createEvent["/create-event-ui"]
  editEvent["/edit-event-ui"]
  createCommunity["/create-community-ui"]
  editCommunity["/edit-community-ui"]
  editQuestions["/edit-community-questions-ui"]
  communityPage -->|"Create event"| createEvent
  communityPage -->|"Edit community page"| editCommunity
  editCommunity -->|"Edit questions"| editQuestions
  eventPage -->|"Edit event"| editEvent
```

## Shared conventions (all UI stages)

- Thin page shells + `PageLayout hasStaticHeader`, same form chrome as the stubs ([`create-page.css`](../../src/pages-ui/CreatePages/create-page.css) + auth-form classes).
- Create and edit share one form component (`mode` + optional `initialValues` + `submitLabel`).
- Submit is local `preventDefault` until stage 4 (loading/disabled state is still fine).
- No `:id` routes — match the rest of the SPA. Edit pages use hardcoded sample copy that matches dummy Polylogue / Lightning Talks, not `getOneEvent` yet.
- Reuse [`SearchDropdown`](../../src/components/AuthForms/components/SearchDropdown.tsx) / [`SearchDropdownMultiple`](../../src/components/AuthForms/components/SearchDropdownMultiple.tsx) for selects and interests. No ARIA, no image-upload pipeline, no map picker, no rich text.

---

## Stage 1 — Event create and edit UI

**Fields (what the event detail page actually shows):** title, image URL, date/time, venue name, street/area text, description, community, `openTo` (`public` | `selective` | `invite-only`), interests.

Skip for now: map coords, `addressLocation` extras (metros, buzzer), HTML description, hosts (session user is implied).

**Files**

- Add [`src/pages/EventEditor/`](../../src/pages/EventEditor/) with `CreateEventPage.tsx`, `EditEventPage.tsx`, `components/EventEditorForm.tsx`, CSS.
- Routes in [`src/index.tsx`](../../src/index.tsx): keep `/create-event-ui`, add `/edit-event-ui`. Point both at the new pages; drop `pages-ui` imports for events.
- Catalog links in [`src/pages/IndexPage.tsx`](../../src/pages/IndexPage.tsx).
- Wire [`CommunityActionButtons`](../../src/pages/CommunityPage/components/CommunityActionButtons/CommunityActionButtons.tsx) “Create event” → `#/create-event-ui`.
- Wire [`EventOverlayActions`](../../src/pages/EventPage/components/EventOverlayActions/EventOverlayActions.tsx) “Edit event” → `#/edit-event-ui` (navigate, then close).

---

## Stage 2 — Community create and edit UI

**Fields (what the community detail page shows):** name, image URL, description, interests.

**Files**

- Add [`src/pages/CommunityEditor/`](../../src/pages/CommunityEditor/) with `CreateCommunityPage.tsx`, `EditCommunityPage.tsx`, `components/CommunityEditorForm.tsx`, CSS.
- Routes: keep `/create-community-ui`, add `/edit-community-ui`. Remove remaining `pages-ui/CreatePages`.
- IndexPage links.
- Wire [`CommunityOverlayActions`](../../src/pages/CommunityPage/components/CommunityOverlayActions/CommunityOverlayActions.tsx) “Edit community page” → `#/edit-community-ui`.

Include a plain link on the edit-community page to the questions route (stub destination until stage 3).

---

## Stage 3 — Edit community questions UI

Standalone page (not a section of edit community), matching how join already consumes [`CommunityQuestion`](../../src/common-libs/types/community.ts) in [`CommunityOverlayJoin`](../../src/pages/CommunityPage/components/CommunityOverlayJoin/CommunityOverlayJoin.tsx).

**UI:** list of question text + required toggle; add and remove rows. Prefill with the three dummy Polylogue questions from [`entryConditionsForOneCommunity`](../../src/data/stores/dummyData.ts) as static copy (still no query). Skip entry `rules` (type is a placeholder).

**Files**

- `EditCommunityQuestionsPage.tsx` + list editor component under `CommunityEditor/`.
- Route `/edit-community-questions-ui`.
- IndexPage link; make the stage 2 link live; optional extra organiser-menu item.

---

## Stage 4 — Dummy data and types

Align form value types with `Event` / `Community` / `CommunityEntryConditions` and add in-memory actions the same way as join/RSVP/signup.

- `createEvent` / `updateEvent` in [`src/data/actions/events/`](../../src/data/actions/events/).
- `createCommunity` / `updateCommunity` / `updateCommunityQuestions` in [`src/data/actions/communities/`](../../src/data/actions/communities/).
- Mutable temp maps (like `tempMemberCommunitiesMap`) so lists can include created items; edit pages call `getOneEvent` / `getOneCommunity` / `getEntryConditionsForOneCommunity` for prefill.
- On success, `navigate` to `#/one-event-ui` or `#/one-community-ui` (detail pages stay on the hardcoded Polylogue/Lightning Talks records unless those getters are switched to the temp store — do that only if it stays small).

No GraphQL. Image stays a URL string.

---

## Out of scope

Manage members, cancel/copy event, announcements, map picker, file upload, HTML editor, parameterized IDs.
