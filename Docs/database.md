# Database Design — Supabase Postgres

## Guest-mode implications

Do not create a database `profiles` row or Supabase Auth user for a guest by default. Guest preferences and optional temporary attempts may remain on-device. When a guest later signs in, only merge local data after an explicit, tested migration/consent flow. Do not automatically attach anonymous history to an account without user confirmation.

## 1. Design principles

- Use UUID primary keys.
- Store timestamps in UTC (`timestamptz`).
- Use foreign keys and indexes for common access paths.
- Use RLS on every learner-facing table.
- Keep public catalogue data separate from private learner records.
- Keep roles and privileged operations server-controlled.
- Do not store payment card data, passwords, or secrets in application tables.

## 2. Core entities

### `profiles`
One learner profile per authenticated user.

| Column | Type | Notes |
|---|---|---|
| `id` | uuid PK | References `auth.users(id)` |
| `display_name` | text | Nullable |
| `avatar_path` | text | Storage object path, not public URL |
| `phone` | text | Optional; collect only if needed |
| `created_at` | timestamptz | Default now |
| `updated_at` | timestamptz | Updated by trigger |

### `categories`
- `id uuid primary key`
- `name text not null`
- `slug text unique not null`
- `description text`
- `sort_order int default 0`
- `is_published boolean default false`

### `courses`
- `id uuid primary key`
- `category_id uuid references categories(id)`
- `title text not null`
- `slug text unique not null`
- `short_description text`
- `description text`
- `cover_path text`
- `level text` — constrained to approved values
- `duration_minutes int`
- `delivery_mode text`
- `is_featured boolean default false`
- `is_published boolean default false`
- `published_at timestamptz`
- `created_at`, `updated_at timestamptz`

### `course_sections`
- `id uuid primary key`
- `course_id uuid references courses(id) on delete cascade`
- `title text not null`
- `sort_order int not null default 0`

### `lessons`
- `id uuid primary key`
- `section_id uuid references course_sections(id) on delete cascade`
- `title text not null`
- `summary text`
- `content_type text` — video, article, file, external
- `content_path text` — protected storage path or approved URL reference
- `duration_seconds int`
- `sort_order int not null default 0`
- `is_preview boolean default false`
- `is_published boolean default false`

### `enrollments`
- `id uuid primary key`
- `user_id uuid references profiles(id)`
- `course_id uuid references courses(id)`
- `status text` — pending, active, completed, cancelled
- `enrolled_at timestamptz`
- `completed_at timestamptz`
- Unique constraint `(user_id, course_id)`.

### `lesson_progress`
- `id uuid primary key`
- `user_id uuid references profiles(id)`
- `enrollment_id uuid references enrollments(id) on delete cascade`
- `lesson_id uuid references lessons(id)`
- `completed_at timestamptz`
- `last_position_seconds int default 0`
- `updated_at timestamptz`
- Unique constraint `(enrollment_id, lesson_id)`.

### `bookmarks`
- `user_id uuid references profiles(id)`
- `course_id uuid references courses(id)`
- `created_at timestamptz`
- Composite primary key `(user_id, course_id)`.

### `announcements` (optional MVP)
- `id uuid primary key`
- `title text not null`
- `body text not null`
- `image_path text`
- `published_at timestamptz`
- `is_published boolean default false`

## 3. Relationships

```text
auth.users 1──1 profiles
categories 1──N courses
courses 1──N course_sections
course_sections 1──N lessons
profiles 1──N enrollments
courses 1──N enrollments
enrollments 1──N lesson_progress
lessons 1──N lesson_progress
profiles N──N courses (through bookmarks)
```

## 4. Indexes

Create indexes for:
- `courses(is_published, published_at desc)`
- `courses(category_id, is_published)`
- `course_sections(course_id, sort_order)`
- `lessons(section_id, sort_order)`
- `enrollments(user_id, status)`
- `lesson_progress(user_id, enrollment_id)`
- `bookmarks(user_id, created_at desc)`

Use `pg_trgm` or full-text search only after defining the search requirements and testing query plans.

## 5. RLS policy intent

- Public/guest: read only published categories, courses, sections, preview lessons, and published announcements.
- Authenticated learner: read their own profile and update allowed profile fields only.
- Learner: read their own enrolments, progress, and bookmarks.
- Learner: insert/delete their own bookmarks.
- Learner: update only their own progress for lessons belonging to an active enrolment.
- Enrolment creation: do not allow arbitrary client-side self-enrolment if approval/payment is required. Use a trusted backend/Edge Function or admin workflow.
- Admin/editor: manage catalogue through a trusted, role-checked server/admin interface.

RLS policies must verify ownership and relationships, not just compare a submitted user ID. Derive the acting user from `auth.uid()`.

## 6. Example policy shape

```sql
alter table public.enrollments enable row level security;

create policy "Learners read own enrollments"
on public.enrollments
for select
to authenticated
using (user_id = (select auth.uid()));
```

This is an illustrative policy, not a complete production policy set. Apply equivalent protection to every private table and test with multiple users.

## 7. Storage buckets

Suggested buckets:
- `course-covers` — public read only if academy approves public covers.
- `lesson-resources` — private; issue short-lived signed URLs after authorization.
- `avatars` — private or public based on product decision; validate file type and size.

Never trust a client-supplied storage path as proof of authorization.

## 8. Migrations and seed data

- Keep SQL migrations in version control.
- Use development-only seed records clearly marked as demo.
- Never seed real learner personal data.
- Apply migrations to staging before production.
- Back up production and rehearse restore procedures.

## 9. Open decisions

- Is enrolment open, approval-based, or payment-based?
- Are courses free, paid, or mixed?
- Are certificates issued and verified by the academy?
- Which roles exist (learner, instructor, editor, admin)?
- Which lesson formats and storage providers are approved?
- What is the retention/deletion policy for learner progress?


## 10. Academy-specific content extensions

The initial schema above is a generic foundation. To represent the confirmed Dreams Virtual Academy catalogue, add or model these concepts before backend integration:

### `subjects`
- `id uuid primary key`
- `name text not null` (Science, Physics, Biology, Chemistry, Mathematics, English, Pedagogy)
- `slug text unique not null`
- `sort_order int default 0`

### `learning_tracks`
Represents an academic or exam-preparation grouping.
- `id uuid primary key`
- `title text not null`
- `track_type text` (school_subject, board_exam, job_test, language)
- `class_level text` (e.g. Class 7–12 where relevant)
- `exam_name text` (e.g. STS / IBA Sukkur, JST, PST)
- `language text` (Sindhi, English, bilingual)
- `is_published boolean default false`

### `course_subjects`
Many-to-many link between courses and subjects:
- `course_id uuid references courses(id) on delete cascade`
- `subject_id uuid references subjects(id)`
- Composite primary key `(course_id, subject_id)`.

### `video_lectures`
- `id uuid primary key`
- `title text not null`
- `description text`
- `subject_id uuid references subjects(id)`
- `learning_track_id uuid references learning_tracks(id)`
- `video_provider text` (approved provider)
- `provider_video_id text` (avoid exposing private source credentials)
- `thumbnail_path text`
- `duration_seconds int`
- `language text`
- `is_public boolean default false`
- `published_at timestamptz`

### `study_resources`
Represents PDF notes, diagrams, slides, and other learning files.
- `id uuid primary key`
- `title text not null`
- `resource_type text` (pdf_note, diagram, slide, past_paper, worksheet)
- `subject_id uuid references subjects(id)`
- `class_level text`
- `language text`
- `storage_path text`
- `is_public boolean default false`
- `published_at timestamptz`

### `assessments`
- `id uuid primary key`
- `title text not null`
- `assessment_type text` (daily_quiz, mock_test, chapter_test)
- `subject_id uuid references subjects(id)`
- `learning_track_id uuid references learning_tracks(id)`
- `duration_seconds int`
- `allow_guest_attempt boolean default false`
- `is_published boolean default false`

### `assessment_questions`
- `id uuid primary key`
- `assessment_id uuid references assessments(id) on delete cascade`
- `question_text text not null`
- `options jsonb not null`
- `explanation text`
- `sort_order int`

Correct answers should not be exposed to the client before submission. Prefer a trusted grading function or a server-side answer key table with restrictive access.

### `assessment_attempts`
- `id uuid primary key`
- `assessment_id uuid references assessments(id)`
- `user_id uuid references profiles(id)` nullable only if anonymous attempts are intentionally supported
- `guest_session_id text` nullable, opaque and non-identifying if anonymous attempts are approved
- `score numeric`
- `started_at timestamptz`
- `submitted_at timestamptz`

Do not store guest attempts in the database by default. Keep them local until anonymous attempt storage and abuse controls are explicitly approved.

### `faculty`
- `id uuid primary key`
- `display_name text not null`
- `qualification text`
- `designation text`
- `bio text`
- `avatar_path text`
- `is_published boolean default false`

Link faculty to courses/batches with a join table if multiple instructors are supported.

## 11. Guest database policy

Guest mode in the initial mock-data app requires no database identity. After Supabase is connected:
- Anonymous reads are allowed only for explicitly public/published catalogue rows.
- No guest access to profiles, enrolments, private resources, or personal progress.
- If anonymous quiz attempts are later enabled, isolate them from learner records, rate-limit submissions, and never trust client-calculated scores.
