import type { AccessMode } from '../../core/state/appStore';
import type {
  Announcement,
  Course,
  CourseListParams,
  CoursePage,
  PracticeAssessment,
  QuizSubmissionResult,
  StudyNote,
  SubjectCategory,
  VideoLecture,
} from '../models/academy';

export interface CourseRepository {
  listCourses(params: CourseListParams): Promise<CoursePage>;
  getCourseById(id: string): Promise<Course | null>;
  listFeaturedCourses(): Promise<Course[]>;
  listAnnouncements(): Promise<Announcement[]>;
}

export interface VideoRepository {
  listVideos(params: {
    search?: string;
    category?: SubjectCategory;
  }): Promise<VideoLecture[]>;
  getVideoById(id: string): Promise<VideoLecture | null>;
}

export interface NotesRepository {
  listNotes(params: {
    search?: string;
    subject?: SubjectCategory;
  }): Promise<StudyNote[]>;
}

export interface PracticeRepository {
  listAssessments(kind?: 'daily_quiz' | 'mock_test'): Promise<PracticeAssessment[]>;
  getAssessmentById(id: string): Promise<PracticeAssessment | null>;
  submitAssessment(params: {
    quizId: string;
    answers: Record<string, number>;
    accessMode: AccessMode;
  }): Promise<QuizSubmissionResult>;
}
