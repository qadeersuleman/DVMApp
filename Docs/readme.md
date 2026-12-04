# Dreams Virtual Academy — Android-First Mobile App

> Product and engineering blueprint based on the official website supplied by the user: https://www.dreamsacademy.online/

## Product identity

Dreams Virtual Academy is an online learning platform focused on Sindh Board (STBB) academic learning and competitive exam preparation. The website presents science, physics, chemistry, mathematics, English, STS/IBA Sukkur, JST/PST pedagogy, video lectures, notes, tests, quizzes, batches, faculty, and student progress.

The mobile app must have its own mobile-native navigation and interaction patterns. It is not a responsive copy of the website.

## Brand direction

Use the supplied logo as the visual reference: deep black/charcoal with a distinctive golden-yellow emblem. Recommended tokens:
- Black `#111111`
- Charcoal `#202020`
- Gold `#F5C400`
- Deep gold `#D6A900`
- Warm white `#FFFDF7`
- Main text `#171717`
- Muted text `#777777`

Gold is an accent for primary actions, progress, and selected states—not a background for every component.

## Website-derived content structure

- Home / Dashboard
- About the academy and faculty
- Batches and courses
- Video lecture library
- Notes and downloadable study material
- Online tests / mock tests
- Daily interactive quizzes
- Student progress
- Profile
- WhatsApp support / admission help

Website content includes STBB-aligned learning and preparation for STS / IBA Sukkur, JST and PST. Publicly listed subject areas include Physics, Biology, Chemistry, Mathematics, English, Pedagogy, Ecology, and general test preparation.

## Guest-first MVP

The app must include **Continue as Guest** on the welcome/authentication entry screen.

Guests can:
- Browse published batches/courses and faculty
- Explore public video lectures
- Read public notes and diagrams
- Attempt quizzes/tests explicitly marked public/guest-accessible
- View academy information and contact/support links

Guest limitations:
- No synced personal profile or cross-device progress
- No paid/enrolled-only lessons or private batch material
- No persistent server-side personal progress
- Enrolment, account-linked bookmarks, and synced progress require sign-in

For guest quiz/test attempts, keep results in temporary local state or local device storage only if approved by product owner; clearly explain that guest progress may be lost after app data is cleared or device changes. Do not silently create an anonymous Supabase account.

## Authentication and backend status

Supabase project URL/keys and Google OAuth credentials are intentionally not configured yet. Build against mock repositories and local sample data. Keep integration interfaces ready so credentials can be added later without rewriting screens.

Google sign-in should be represented in the UI and documented as a future integration. Do not show it as operational until provider setup, redirect URLs, package fingerprints, and callback handling are configured.

## Proposed stack

- React Native CLI + TypeScript
- React Navigation
- TanStack Query for server state
- Zustand for small client/UI state
- React Native Reanimated + Gesture Handler
- `lucide-react-native`
- React Hook Form + Zod
- MMKV for non-sensitive local preferences
- Supabase later: Postgres, Auth, Storage, optional Edge Functions

## Documentation map

- [Product requirements](pro.md)
- [Design system and UX](design.md)
- [Architecture](architecture.md)
- [Database design](database.md)
- [API contracts](api.md)
- [Implementation plan](projectimplemention.md)
- [Setup](stup.md) / [setup alias](setup.md)
- [Feature implementation](featureimplement.md)
- [Authentication and security](authentication-and-security.md)
- [Testing and QA](testing-and-qa.md)
- [Debugging](debugging.md)

## Source-of-truth and content integrity

Use the official website as the content reference: https://www.dreamsacademy.online/

Website pages reviewed:
- `/` — home, academy overview, faculty, featured content and support
- `/courses` — live batches/courses and admission details
- `/videos` — video lecture library and categories
- `/notes` — notes section
- `/tests` — online tests
- `/quizzes` — daily quizzes
- `/progress` — student progress area

Only reproduce public information that the academy approves for the app. Website values such as fees, batch timings, teacher details, student counts, testimonials, and active batch status can change; store them as editable content rather than hardcoding them in the app.

## Delivery status

This archive is a planning blueprint, not a completed application. No live backend, OAuth provider, payment flow, or production catalogue has been configured.
