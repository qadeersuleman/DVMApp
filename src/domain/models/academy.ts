export type AccessPolicy = 'public' | 'enrolled';

export type SubjectCategory =
  | 'All'
  | 'Science'
  | 'Physics'
  | 'Biology'
  | 'Chemistry'
  | 'Mathematics'
  | 'English'
  | 'Pedagogy'
  | 'Ecology'
  | 'Test Prep';

export interface CourseLesson {
  id: string;
  courseId: string;
  title: string;
  durationLabel: string;
  isPublicPreview: boolean;
  summary: string;
  language: 'English' | 'Sindhi' | 'Sindhi / English';
  keyPoints: string[];
}

export interface Course {
  id: string;
  title: string;
  category: Exclude<SubjectCategory, 'All'>;
  targetExamOrClass: string;
  deliveryMode: 'Recorded + Live Support' | 'Recorded Series' | 'Live Online Batch';
  durationLabel: string;
  summary: string;
  outcomes: string[];
  accessPolicy: AccessPolicy;
  instructorName?: string;
  instructorRole?: string;
  scheduleNote?: string;
  featured: boolean;
  lessons: CourseLesson[];
}

export interface VideoLecture {
  id: string;
  title: string;
  category: Exclude<SubjectCategory, 'All'>;
  durationLabel: string;
  language: 'English' | 'Sindhi' | 'Sindhi / English';
  topicTag: string;
  description: string;
  accessPolicy: AccessPolicy;
  instructorName?: string;
  keyTakeaways: string[];
}

export type NoteResourceType = 'PDF Notes' | 'Diagram' | 'Solved Questions' | 'Summary';

export interface StudyNote {
  id: string;
  title: string;
  subject: Exclude<SubjectCategory, 'All'>;
  classOrExam: string;
  resourceType: NoteResourceType;
  fileSizeLabel: string;
  language: 'English' | 'Sindhi' | 'Sindhi / English';
  accessPolicy: AccessPolicy;
  previewExcerpt: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
}

export interface QuizSubmissionResult {
  quizId: string;
  score: number;
  totalQuestions: number;
  reviewItems: Array<{
    questionId: string;
    prompt: string;
    selectedIndex: number | null;
    correctIndex: number;
    explanation: string;
  }>;
}

export interface PracticeAssessment {
  id: string;
  title: string;
  kind: 'daily_quiz' | 'mock_test';
  category: Exclude<SubjectCategory, 'All'>;
  targetExam: string;
  durationMinutes: number | null;
  questionCount: number;
  guestAllowed: boolean;
  instructions: string[];
  questions: QuizQuestion[];
}

export interface Announcement {
  id: string;
  title: string;
  body: string;
  publishedLabel: string;
}

export interface CourseListParams {
  search?: string;
  category?: SubjectCategory;
  page?: number;
  pageSize?: number;
}

export interface CoursePage {
  items: Course[];
  total: number;
  page: number;
  hasMore: boolean;
}
