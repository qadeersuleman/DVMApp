# Application Architecture

## Guest-first startup and access model

The app must start without backend credentials. During the first phase, use a `MockAuthRepository` with a local guest session state and mock content repositories. Guest mode is not a Supabase anonymous user.

Suggested session model:

```ts
export type AppSession =
  | { kind: 'guest'; startedAt: string }
  | { kind: 'authenticated'; userId: string };
```

Use an `AccessPolicy`/content visibility field to gate restricted content at both UI and repository/backend levels. Route guards are UX only; future Supabase RLS and trusted server rules must enforce authorization.

## 1. Architecture goals

- Feature-first organization that can scale without becoming over-engineered.
- Supabase can be connected later without rewriting screens.
- Clear separation between UI, application logic, domain models, and data sources.
- Predictable server-state caching and local UI state.
- Easy testing through repository interfaces and dependency injection.

## 2. Recommended stack

| Concern | Choice | Responsibility |
|---|---|---|
| Mobile | React Native CLI + TypeScript | Android application |
| Navigation | React Navigation | Native stack and tabs |
| Server state | TanStack Query | Fetching, caching, retries |
| UI/client state | Zustand | Theme, transient UI state |
| Forms | React Hook Form + Zod | Validation |
| Motion | Reanimated + Gesture Handler | Animations/gestures |
| Icons | lucide-react-native | Consistent icon system |
| Backend later | Supabase | Auth, Postgres, Storage |
| Local preferences | react-native-mmkv | Non-sensitive preferences |
| Testing | Jest, RNTL, Maestro | Unit, component, E2E |

Use React Native's New Architecture only after checking compatibility of every native dependency.

## 3. Suggested folder structure

```text
src/
  app/
    App.tsx
    providers/
      AppProviders.tsx
      QueryProvider.tsx
      ThemeProvider.tsx
    navigation/
      RootNavigator.tsx
      AuthNavigator.tsx
      MainTabNavigator.tsx
      linking.ts
  core/
    config/
    errors/
    hooks/
    storage/
    theme/
    utils/
    validation/
  components/
    ui/
    feedback/
    layout/
  features/
    onboarding/
    home/
    catalog/
      api/
      components/
      hooks/
      screens/
      types/
    course-details/
    learning/
    lesson-player/
    bookmarks/
    notifications/
    profile/
    auth/
  data/
    repositories/
    mock/
    supabase/
  domain/
    models/
    repositories/
    use-cases/
  assets/
    fonts/
    images/
    animations/
  test/
```

## 4. Dependency direction

Screens/components → feature hooks/use-cases → repository interfaces → repository implementations.

Domain types should not import React Native, Supabase SDK, or screen components. Supabase-specific query details remain inside `data/supabase` implementations.

## 5. Repository pattern

Example interface:

```ts
export interface CourseRepository {
  listCourses(params: CourseListParams): Promise<CoursePage>;
  getCourseById(id: string): Promise<Course | null>;
  listFeaturedCourses(): Promise<Course[]>;
}
```

Create `MockCourseRepository` first. Later add `SupabaseCourseRepository` implementing the same contract. A screen should not know which implementation is active.

## 6. State ownership

- TanStack Query: catalogue, course details, enrolments, lesson data, profile from server.
- Zustand: selected theme, transient player UI state, temporary filters if needed.
- MMKV: onboarding completion, theme preference, small non-sensitive settings.
- Secure storage: session tokens should be managed by the supported auth SDK/storage adapter; do not manually store passwords or tokens in ordinary preferences.

Avoid duplicating query data in Zustand.

## 7. Query conventions

- Query keys are centralized and typed.
- Paginate course catalogue.
- Use stale times appropriate to content volatility.
- Invalidate enrolment/progress queries after mutations.
- Cancel obsolete searches.
- Retry transient network errors only; do not retry validation/authorization errors endlessly.
- Provide optimistic updates only where rollback is safe.

Example key factory:

```ts
export const queryKeys = {
  courses: {
    all: ['courses'] as const,
    list: (filters: CourseFilters) => ['courses', 'list', filters] as const,
    detail: (id: string) => ['courses', 'detail', id] as const,
  },
  learning: {
    mine: ['learning', 'mine'] as const,
    progress: (enrollmentId: string) =>
      ['learning', 'progress', enrollmentId] as const,
  },
};
```

## 8. Startup flow

1. Native app initializes.
2. Load non-sensitive preferences and theme.
3. Initialize auth client only when configured.
4. Resolve an existing session if the auth provider is configured.
5. If there is no session, allow a Guest session mode without fabricating a user ID.
6. Fetch learner profile only for an authenticated user.
7. Route to onboarding, welcome, guest home, or authenticated app.
8. Defer non-critical analytics and prefetching until after first render.

Do not block startup on optional announcements or course recommendations.

## 9. Error handling

Normalize errors into categories: network, validation, unauthenticated, forbidden, not found, rate limited, server, unknown. UI should display human-readable messages and a retry action where appropriate. Never show raw SQL, access tokens, stack traces, or provider secrets.

## 10. Environment separation

Use separate Supabase projects for local/development, staging, and production. Public client URL and anon/publishable key may be embedded in a mobile app when protected by RLS and proper policies. Never embed service-role keys. Use build-time environment configuration and do not commit `.env` files.

## 11. Performance

- FlatList/FlashList only after measuring list behavior; use stable keys and memoized rows.
- Resize/compress images and use cached image loading.
- Avoid large objects in global state.
- Keep expensive transforms off the render path.
- Avoid unnecessary re-renders from inline object/function props in hot lists.
- Lazy-load secondary screens and heavy player dependencies.
- Profile release builds on real Android devices.

## 12. Architecture decision records

Record important decisions in `docs/adr/`:
- ADR-001: React Native CLI over Expo
- ADR-002: Supabase as backend
- ADR-003: Repository abstraction with mock-first development
- ADR-004: TanStack Query for server state
- ADR-005: Navigation and deep-link strategy

Revisit decisions when constraints change; do not add libraries without a concrete requirement.


## 13. Guest mode implementation

Represent access mode explicitly:

```ts
export type AccessMode =
  | { kind: 'guest' }
  | { kind: 'authenticated'; userId: string };
```

Guest mode must not create a fake Supabase user or store a fake auth token. Public repositories return only published content. Authenticated repositories add learner-specific operations. Gate protected actions in the application layer and enforce them again with RLS/backend authorization after Supabase is connected.

For the first phase, `MockCourseRepository`, `MockVideoRepository`, `MockNotesRepository`, and `MockPracticeRepository` should supply clearly labeled demo content. Later Supabase implementations can replace them without changing screens.
