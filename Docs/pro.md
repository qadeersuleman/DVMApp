# Product Requirements — Dreams Virtual Academy Mobile

## 1. Product summary

**Product:** Dreams Virtual Academy Mobile  
**Platform:** Android first  
**Audience:** Sindh Board learners and candidates preparing for STS / IBA Sukkur, JST, PST and related exams  
**Primary goal:** Give students one simple place to watch lectures, access notes, practise MCQs, take tests, and track learning progress.

## 2. Website-derived product scope

The official website (https://www.dreamsacademy.online/) presents:
- Academic learning aligned with Sindh Textbook Board (STBB), including school science subjects
- Physics, Biology, Chemistry, Mathematics and English learning
- Competitive test preparation including STS / IBA Sukkur, JST and PST pedagogy
- Live online batches and courses
- Recorded video lecture library
- PDF notes, diagrams, chapter summaries and solved questions
- Daily interactive quizzes and online mock tests
- Student progress tracking
- Faculty profiles and WhatsApp support/admission help

The app should preserve this educational identity while using a different mobile UX from the website.

## 3. User types

### Guest learner
Can explore public content without creating an account. Can access public previews and public quizzes/tests. Guest activity is local/temporary and is not synced across devices.

### Registered learner
Can access content according to their enrolment/access rights, save learning items, and sync progress and test history.

### Enrolled batch student
Can access batch-specific content, resources, and any approved learner-only material.

### Academy content manager
Manages batches, lectures, notes, quizzes, tests, faculty, and announcements through a future trusted admin workflow. Do not expose privileged admin operations inside the learner app.

## 4. Authentication strategy

Initial build:
- Welcome screen offers **Continue as Guest**.
- Google sign-in button can be shown as “Coming soon” or disabled until configured.
- Email/password screens may be built as UI only if desired, but no real auth is active until Supabase is configured.
- No Supabase credentials are required during the mock-data phase.
- Do not create an anonymous backend account automatically.

Guest access is a core supported journey, not a bypass hack.

## 5. MVP feature requirements

### Home
- Welcome/greeting
- Search across public learning content
- Quick access to Videos, Notes, Tests, Quizzes, Batches
- Featured or latest lectures
- Subject/category shortcuts
- Academy announcements when available
- Guest-aware callout explaining benefits of signing in

### Courses and batches
- Browse batches/courses
- Filter by subject, class/grade, exam target, and availability where data exists
- Course/batch details: title, instructor, description, syllabus, schedule, fee and enrolment route only when verified
- WhatsApp admission/support action using approved academy contact details

### Video lectures
- Search by title/topic/tag
- Filter by subject/category
- Video detail/player
- Related lectures
- Public vs enrolled-only access states
- Resume playback only when progress persistence is available

### Notes and study material
- Browse notes by class, subject, chapter and content type
- Preview PDF/diagram where permitted
- Download/share only when content license and academy policy allow
- Show file size and offline availability when known

### Tests and quizzes
- Public daily quiz
- Timed mock test when configured
- MCQ question interface
- Submit and score
- Correct-answer review and explanations when supplied
- Attempt history for signed-in learners
- Guest results remain temporary/local

### Progress
- Signed-in learner dashboard: course/lecture progress, test attempts, scores, recent activity
- Guest: clearly labelled local/temporary session summary only; no claim of cloud sync
- Do not fabricate streaks, pass rates, rankings, or progress metrics

### Profile
- Learner details after authentication
- Saved items and settings
- Sign out
- Help, privacy, terms
- Guest profile state explains sign-in benefits

## 7. Navigation model

Recommended bottom tabs:
1. Home
2. Learn
3. Practice
4. My Progress
5. Profile

Within Learn: Batches, Videos, Notes. Within Practice: Quizzes and Tests. Hide bottom tabs during immersive video playback and timed tests where appropriate.

## 7. Guest permissions matrix

| Feature | Guest | Signed-in learner |
|---|---|---|
| Browse public batches | Yes | Yes |
| Browse public videos | Yes | Yes |
| Watch public previews | Yes | Yes |
| Read public notes | Yes | Yes |
| Public quizzes | Yes | Yes |
| Public mock tests | If enabled | Yes |
| Enrolled-only resources | No | If enrolled/authorized |
| Cloud progress sync | No | Yes |
| Cross-device history | No | Yes |
| Account-linked bookmarks | No | Yes |
| Enrolment request | Sign-in/contact route | Yes, subject to rules |

## 8. Non-functional requirements

- Smooth Android interactions on mid-range devices
- Low-data-friendly lists and media thumbnails
- Resilient network states and retry
- Accessible text scaling and screen-reader labels
- Secure authorization for private content
- No secrets in mobile bundle
- RLS for all client-accessible private data
- Clear disclosure of guest data limitations

## 9. MVP acceptance criteria

- Guest can enter app without Google/Supabase credentials.
- Guest can browse public content using mock data.
- Guest cannot access restricted content by changing a screen route.
- Public quiz flow works with sample questions.
- Guest result is clearly local/temporary.
- Signed-in route placeholders are ready for future auth integration.
- All main screens include loading, empty, error, and offline states.
- App content reflects the academy's real subject and exam-preparation structure.


## 14. Guest access rules

Guest is an app access mode, not an academy account and not a database role.
- Guest can read public/published content.
- Guest may take a public quiz if its configuration explicitly allows anonymous attempts.
- Guest test results are temporary/local unless the product owner approves anonymous server-side records.
- Guest cannot see personal progress, enrolled-only material, private batch groups, or another learner's data.
- Prompt sign-in only at the point a protected/personal feature is requested.
- On sign-in, offer to merge local bookmarks/preferences only if that merge behavior is implemented and tested.
