# Feature Implementation Guide

## 1A. Guest entry and permissions

- Welcome screen includes a prominent `Continue as Guest` action.
- Guest action opens the main learner app without network authentication.
- Guest sees only public/preview content.
- Restricted content shows a clear sign-in/enrolment prompt.
- Guest quiz/test results are temporary/local and labelled as such.
- Sign-in later must not silently discard or merge local attempts; define an explicit merge policy.
- Do not create an anonymous Supabase account.

## 1. Build features in vertical slices

Each feature should contain:
- `screens/` — screen-level composition
- `components/` — feature-specific UI
- `hooks/` — query/mutation hooks
- `api/` — repository-facing functions
- `types/` — feature models
- `__tests__/` — tests where useful

Keep shared primitives in `src/components/ui`; do not move every component into a global folder.

## 2. Home

Requirements:
- Personalized greeting when signed in; neutral welcome for guests.
- Continue Learning only when an active enrolment and recent lesson exist.
- Featured courses from published catalogue.
- Categories based on backend data.
- Pull-to-refresh.
- Skeleton, empty, offline, and error states.

Avoid hardcoded course counts, learner streaks, or testimonials.

## 3. Explore and search

- Debounce text input (approximately 250–350 ms).
- Reset page/cursor when filters change.
- Keep sort order stable.
- Provide clear-all filters.
- Use server-side pagination.
- Preserve search state only when it improves navigation return behavior.

## 4. Course detail

Display:
- Course name and verified summary
- Cover image with branded fallback
- Level, duration, delivery mode
- Outcomes and curriculum
- Instructor details only if supplied
- Enrolment status and action

Do not show a fee, rating, certificate, or start date unless the academy provides it.

## 5. My Learning

- Separate active and completed courses.
- Show progress based on completed lessons / eligible lessons.
- Provide Resume action based on last accessed incomplete lesson.
- Refresh data on screen focus only when cache is stale.
- Empty state links to Explore.

## 6. Lesson experience

- Check enrolment authorization before loading protected content.
- Support video/article/file content types as approved.
- Show player loading, failure, retry, and unavailable states.
- Save progress periodically and on safe lifecycle events.
- Avoid marking a lesson complete merely because it was opened.
- Use idempotent progress updates.
- Provide captions/transcript if available.

## 7. Bookmarks

- Guests may store temporary local bookmarks if product owner approves.
- Signed-in bookmarks sync through the backend.
- On sign-in, define whether guest bookmarks merge or are discarded.
- Optimistic toggle must roll back if the server rejects the mutation.

## 8. Profile and settings

- Editable fields should be allow-listed.
- Theme preference can be local.
- Notification preferences should reflect actual notification infrastructure.
- Sign-out clears user-scoped query cache.
- Account deletion requires re-authentication/confirmation and a trusted backend workflow.

## 9. Google sign-in

- Configure Google provider in Supabase.
- Register Android package name and SHA fingerprints with Google Cloud/Firebase as required by the chosen OAuth flow.
- Configure redirect/deep-link scheme and intent filters.
- Handle cancellation, missing email, provider errors, and callback failures.
- Test on debug and release signing fingerprints.
- Do not ship until OAuth consent configuration and privacy disclosures are complete.

## 10. Motion and interaction

Use Reanimated for:
- Press feedback
- Progress transitions
- Screen transitions
- Bottom sheets
- Small onboarding illustrations

Do not animate large lists row-by-row or run expensive loops continuously.

## 11. Feature acceptance checklist

- [ ] Types are explicit.
- [ ] Loading/empty/error/offline states exist.
- [ ] Accessibility labels exist.
- [ ] Query keys and invalidation are correct.
- [ ] No duplicated server state in Zustand.
- [ ] Business rules are not only enforced in UI.
- [ ] Unit/component tests cover critical behavior.
- [ ] Feature works with mock repository and Supabase repository.


## 12. Guest-first implementation order

1. Welcome/auth entry screen with functional Continue as Guest.
2. Guest Home with quick links to Videos, Notes, Quizzes, and Mock Tests.
3. Learn catalogue: subject, class, and exam-preparation filters.
4. Video library with search and category chips.
5. Notes/resources library with preview/download rules.
6. Practice module: quiz instructions, timer if applicable, answer review, and results.
7. Batch details and admission/support route.
8. Sign-in prompts at protected actions only.

## 13. Guest route guard

A guest can enter public routes. A protected route should show a clear sign-in explanation and actions to sign in or go back. Do not redirect guests to login immediately after app launch.

Example application-layer guard:

```ts
function canAccessPersonalLearning(mode: AccessMode): boolean {
  return mode.kind === 'authenticated';
}
```

This is a UX guard only. Once the backend is connected, RLS and trusted server checks remain the actual security boundary.

## 14. Academy modules

### Video Lectures
Use categories such as Pedagogy, Biology, Physics, Chemistry, Ecology, Test Prep, and General where those categories are present in the approved catalogue. Keep search by title/topic/tag and show title, description, duration, language, and teacher only when verified.

### Notes and diagrams
Support PDF notes, diagrams, solved questions, and slides. Use a document viewer or system share/open flow. Respect public/private access rules and provide a branded fallback if a file is unavailable.

### Quizzes and mock tests
Show instructions before start, question progress, answer selection, submit confirmation, result/answer review, and retry rules. Never expose correct answers in the client payload before submission. Guest attempts are allowed only when the assessment configuration says so.

### Batches and admissions
Show approved fee, duration, schedule, instructor, and status. If enrolment is handled via WhatsApp, make the action explicit and open the official support/admission link. Do not implement a fake in-app payment flow.
