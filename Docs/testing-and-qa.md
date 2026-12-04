# Testing & Quality Assurance

## 1. Quality goals

Verify correctness, accessibility, performance, resilience, security boundaries, and usability on real Android devices. A successful build is not a release-quality app.

## 2. Test layers

### Unit tests
Use Jest for:
- Formatting and utility functions
- Progress calculation
- Filter/query parameter construction
- Validation schemas
- Repository mapping and error normalization

### Component tests
Use React Native Testing Library for:
- Buttons and inputs
- Course cards
- Search/filter interactions
- Empty/error states
- Form validation
- Accessibility labels

### Integration tests
Verify:
- Navigation and auth gating
- Repository-to-query integration
- Progress mutation and invalidation
- Bookmark rollback
- Session expiry behavior

### End-to-end tests
Use Maestro or an equivalent Android E2E framework for:
- First launch/onboarding
- Guest catalogue browsing
- Sign-in
- Course detail
- Enrolled learner opens lesson
- Resume and progress update
- Sign-out

## 3. Test environments

- Unit/component: deterministic mock repositories.
- Integration: dedicated Supabase staging project.
- E2E: emulator plus at least one physical Android device.
- Production smoke test: read-only, controlled test account.

Never run destructive test cases against production learner data.

## 4. Critical test cases

| Area | Scenario | Expected result |
|---|---|---|
| Startup | First install | Onboarding or welcome appears |
| Startup | Existing session | Learner is routed correctly |
| Catalogue | No published courses | Helpful empty state |
| Search | No matching result | No-results message and clear filters |
| Auth | Wrong credentials | Safe actionable error |
| OAuth | User cancels Google | Return to sign-in without crash |
| OAuth | Invalid callback | Safe error and retry |
| Learning | User not enrolled | Protected lesson unavailable |
| Progress | Duplicate completion request | One consistent completion record |
| RLS | User A requests User B progress | Access denied/no data |
| Network | Connection lost during mutation | Retry/reconcile without duplicate |
| Accessibility | Large font enabled | Content remains usable |
| Navigation | Android back | Correct previous screen |

## 5. Visual QA

- Check 320, 360, 393, and larger dp widths.
- Check small and large font settings.
- Check light and dark theme.
- Check keyboard visibility on forms.
- Check system bars and cutouts.
- Check images with slow network.
- Check empty, loading, error, and offline states.
- Compare screenshots against approved design references.

## 6. Performance QA

Measure release builds:
- Cold start and warm start
- Home content first-render time
- Catalogue scroll smoothness
- Memory use during image-heavy lists
- Player startup and seek behavior
- App size and native dependency footprint

Use Android Studio Profiler and React Native profiling tools. Optimize based on measurements, not assumptions.

## 7. Accessibility QA

- Screen reader can identify controls.
- Icon-only buttons have labels.
- Touch targets are sufficiently large.
- Text contrast is adequate.
- Font scaling does not clip content.
- Motion is not essential to understand state.
- Focus order is logical.
- Errors are announced and actionable.

## 8. Release gates

A release candidate must:
- Pass typecheck, lint, unit tests, and critical E2E flows.
- Have no known critical/high security defects.
- Pass RLS isolation tests.
- Be tested on a physical Android device.
- Include approved privacy policy, terms, and support details.
- Have correct app icon, package ID, version, signing, and store assets.
- Have crash monitoring and rollback/release notes plan.

## 9. Bug report template

```text
Title:
Build/version:
Device and Android version:
Environment:
Steps to reproduce:
Expected:
Actual:
Frequency:
Screenshots/video:
Logs (redact tokens and personal data):
Severity:
```
