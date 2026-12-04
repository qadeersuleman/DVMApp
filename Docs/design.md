# Design System & Mobile UX

## 1. Creative direction

**Concept:** Modern academic confidence with a premium black-and-gold identity.

The supplied logo uses a dark wordmark and a golden `D`/academic cap motif. Translate that into a restrained UI: charcoal surfaces, warm white reading areas, gold action accents, confident typography, and generous spacing.

Do not use gold for long paragraphs or every icon. Gold should signal the primary action, progress, selection, or a meaningful highlight.

## 2. Design tokens

```ts
export const colors = {
  brand: {
    black: '#111111',
    charcoal: '#202020',
    gold: '#F5C400',
    goldDeep: '#D6A900',
    cream: '#FFF9E8',
  },
  light: {
    background: '#FFFDF7',
    surface: '#FFFFFF',
    text: '#171717',
    muted: '#777777',
    border: '#EAE6DA',
  },
  dark: {
    background: '#111111',
    surface: '#202020',
    text: '#FFFFFF',
    muted: '#B5B5B5',
    border: '#383838',
  },
  status: {
    success: '#16865B',
    warning: '#B7791F',
    error: '#C63D45',
    info: '#3677C8',
  },
};
```

Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40.  
Radius: 10 (small), 16 (card), 22 (feature card), 999 (pill).  
Minimum interactive target: 44–48 dp.  
Use 1 dp borders and subtle elevation; avoid stacking multiple shadows.

## 3. Typography

Recommended family: **Manrope** for headings and UI, with **Inter** as a neutral alternative. Bundle font files with appropriate licenses; otherwise use Android system sans-serif.

Suggested hierarchy:
- Display: 30–34 / bold
- Screen title: 24–28 / bold
- Section title: 18–20 / semibold
- Card title: 16–18 / semibold
- Body: 14–16 / regular
- Caption: 12–13 / medium

Use line height around 1.35–1.5 for reading. Do not hardcode text sizes in dozens of components; use typography tokens and support system font scaling.

## 4. Layout principles

- Design around a 360 dp baseline, then validate 320 dp and larger Android screens.
- Use safe areas and respect status/navigation bars.
- Keep primary actions within comfortable thumb reach.
- Use vertical rhythm and whitespace instead of decorative separators.
- Keep content cards visually consistent.
- Use skeletons for content loading, not blocking full-screen spinners for every request.
- Use bottom sheets for short contextual actions; use full screens for complex tasks.
- Use sticky bottom CTA only when it does not cover content.

## 5. Key screen composition

### Splash
Dark background, centered logo, subtle gold accent animation. Keep short and skippable by the app's startup logic; never delay the app for a long brand animation.

### Welcome and onboarding
Three concise slides: learn science in Sindhi/English, prepare for STS/JST/PST, and practice with videos/notes/quizzes. The entry screen must clearly offer:
- Continue with Google (disabled or clearly marked “Coming soon” until configured)
- Continue with Email (only when implemented)
- **Continue as Guest** (fully functional immediately)

Do not make users create an account just to explore public resources. Include Skip and clear page indicators; show onboarding only until completed.

### Home
- Greeting and profile avatar
- Search entry point
- Hero card: “Continue learning” when the learner has active enrolments; otherwise a discovery-focused welcome card
- Subject/exam-preparation chips (Science, Physics, Biology, Chemistry, Mathematics, English, STS/JST/PST)
- Featured batches and lecture series
- Quick actions for Videos, Notes, Daily Quiz, and Mock Tests
- Learning progress summary for signed-in learners; discovery-focused content for guests
- Latest academy announcements (only if configured)

### Explore
- Search input
- Category and level filters
- Sort controls
- Paginated course cards
- Clear no-results state

### Course detail
- Cover image or branded fallback
- Title, category, level, duration, delivery format
- Short description and learning outcomes
- Curriculum preview
- Instructor information when verified
- Enrolment CTA / enrolled state
- Share action

### My Learning
- Active / Completed tabs
- Progress bars
- Last lesson and Resume action
- Empty state linking to Explore

### Lesson player
- Minimal chrome and clear back action
- Player area with loading/error/retry
- Lesson title and section
- Previous/Next controls
- Mark complete action
- Resources and transcript/captions when available
- Preserve playback position where supported

### Profile
- Avatar/name/email
- Learning summary
- Account settings
- Theme and notification preferences
- Help, privacy, terms, sign out

## 6. Motion language

Use React Native Reanimated for purposeful, short transitions:
- Screen enter: fade + 8–12 dp vertical movement, 180–240 ms
- Card press: scale to 0.98, 100–140 ms
- Bottom sheet: spring with restrained damping
- Progress: animate from previous to new value
- Skeleton shimmer: subtle and disabled/reduced when motion reduction is requested

Avoid continuous background animations, heavy parallax, long splash animations, and animating large lists. Respect Android reduce-motion/accessibility preferences where possible.

## 7. Iconography

Use `lucide-react-native` consistently. Suggested icons:
- Home, Search, BookOpen, GraduationCap, Bookmark, UserRound
- Play, Pause, Clock3, CheckCircle2, Download, FileText
- Bell, Settings2, ChevronRight, ArrowLeft, CircleHelp

Use one icon size system (20/24 dp). Do not mix emoji, random icon packs, and custom line icons in the same navigation.

## 8. Components

Build reusable primitives:
- `AppScreen`
- `AppText`
- `AppButton` (primary, secondary, ghost, destructive)
- `AppInput`
- `SearchField`
- `CourseCard`
- `CategoryChip`
- `ProgressBar`
- `Avatar`
- `SectionHeader`
- `EmptyState`
- `ErrorState`
- `Skeleton`
- `BottomSheet`
- `NetworkBanner`
- `LessonRow`

Every component needs documented variants, accessibility labels, disabled/loading states, and theme support.

## 9. Accessibility and localization

- Contrast target: WCAG AA for normal text.
- Never communicate status by color alone.
- Support dynamic type/font scaling.
- Add labels and hints for icon-only buttons.
- Announce important loading/error/success changes.
- Ensure player controls have meaningful labels.
- Plan Urdu/RTL support before adding localized content; verify layout direction, punctuation, icons, and mixed-script text.

## 10. Design QA checklist

- [ ] 320 dp width does not clip primary content.
- [ ] Large font settings do not hide actions.
- [ ] Light and dark themes are legible.
- [ ] Gold text is not used on white for small body copy.
- [ ] Touch targets are at least 44 dp.
- [ ] Loading, empty, error, offline, and success states exist.
- [ ] Keyboard does not cover form actions.
- [ ] Back behavior is predictable.
- [ ] Motion remains smooth on a mid-range Android device.


## 11. Guest entry screen UX

The welcome screen should make guest access visible without making authentication look mandatory:
- Primary visual: Dreams Academy logo and a short Sindhi/English learning promise.
- Google button: present as a planned provider only if the interaction is disabled until configured; do not fake a successful sign-in.
- Guest button: active and navigates into the public app immediately.
- Optional email sign-in: only show when implemented.
- Explain briefly that progress sync, enrolled batch access, and personal profile require an account.

## 12. Content navigation labels

Use familiar app labels, not literal website page labels where they feel awkward:
- Learn: Subjects, Courses/Batches, Video Lectures, Notes
- Practice: Daily Quiz, Mock Tests, Exam Preparation
- My Progress: scores, attempts, completion, recent learning
- Support: WhatsApp and academy contact
Support Sindhi and English labels; keep the first release's language selection simple and consistent.
