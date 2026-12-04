# Project Implementation Roadmap

## Updated initial milestone: guest-first, no credentials

Do not wait for Supabase or Google configuration to build the app. The first runnable milestone must include the welcome screen, Continue as Guest, and a complete mock-data browsing journey. Google sign-in remains a clearly marked future integration until credentials and redirect configuration are supplied.

## Delivery strategy

Build in vertical slices. Complete one user journey end-to-end with mock data before connecting the backend. This reduces the risk of designing the entire UI around an API that is not ready.

## Phase 0 — Product confirmation

- Confirm the official academy website/domain and approved logo files.
- Use https://www.dreamsacademy.online/ as the confirmed content reference. Collect approved course/batch catalogue, subject and exam categories, video metadata, notes/resources, quiz rules, faculty details, fees, schedules, and admission process.
- Confirm whether guest browsing is allowed.
- Confirm whether the app is learner-only.
- Confirm video host, resource access, privacy policy, and support contact.
- Approve brand tokens and initial wireframes.

**Exit:** Product owner signs off on MVP scope and content source.

## Phase 1 — Foundation

- Create React Native CLI TypeScript project.
- Configure Android application ID, app name, icons, splash, and environment files.
- Add navigation, theme tokens, fonts, icons, query provider, and error boundary.
- Add linting, formatting, TypeScript strict mode, and test setup.
- Create reusable UI primitives.

**Exit:** App boots on emulator and a physical Android device; CI checks pass.

## Phase 2 — Guest-first UI with mock data

Implement a working guest entry before the feature screens. Google and Supabase credentials are not required in this phase. Implement in this order:
1. Splash and onboarding
2. Welcome screen with functional Continue as Guest
3. Home
3. Explore/catalogue
4. Search and filters
5. Course detail
6. Authentication screens (mock flow)
7. My Learning
8. Curriculum and lesson detail
9. Profile and settings

**Exit:** Main user journeys work without a backend; all states are represented.

## Phase 3 — Supabase foundation (later, after credentials are supplied)

- Create development and staging projects.
- Add SQL migrations and schema.
- Configure Auth providers and redirect URLs.
- Add RLS policies and test with two learner accounts.
- Create Storage buckets and access rules.
- Implement Supabase repositories behind existing interfaces.

**Exit:** Real catalogue and learner data work under least-privilege access.

## Phase 4 — Learning experience

- Implement enrolment state.
- Load curriculum and lesson resources.
- Integrate selected video player/provider.
- Persist playback position if supported.
- Mark lesson complete and update progress.
- Handle offline/reconnect reconciliation.

**Exit:** Learner can resume and complete a lesson with consistent progress.

## Phase 5 — Production readiness

- Google OAuth verification and Android deep-link testing.
- Privacy policy, terms, account deletion, and support routes.
- Accessibility and localization QA.
- Crash reporting and performance profiling.
- Play Store listing assets and release signing.
- Closed testing and feedback cycle.

**Exit:** Release candidate passes QA and operational review.

## Suggested sprint breakdown

| Sprint | Deliverable |
|---|---|
| 1 | Foundation, tokens, navigation, component library |
| 2 | Home, Explore, catalogue, course details |
| 3 | Auth UI, profile, learner dashboard |
| 4 | Curriculum, lesson player, mock progress |
| 5 | Supabase schema, RLS, repository integration |
| 6 | Google auth, QA, accessibility, release prep |

Adjust sprint length to team capacity; these are planning slices, not calendar guarantees.

## Definition of done

- Acceptance criteria met.
- TypeScript and lint checks pass.
- Tests cover important business logic.
- Loading, empty, error, offline, and retry states included.
- Accessibility labels and font scaling checked.
- No secrets or personal data in logs.
- Tested on at least one lower/mid-range Android device.
- Product owner approves content and UX.


## Content verification checklist

Before using production data, verify:
- Current batch names, fees, schedules, and admission status.
- Which videos and notes may be shown publicly in the app.
- Whether guest users may attempt each quiz/mock test.
- Current faculty names, qualifications, and approved photos.
- WhatsApp/admission contact links.
- Whether learner progress is tracked on the website already and whether migration is required.
