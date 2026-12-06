import type { NavigatorScreenParams } from '@react-navigation/native';
import type { SubjectCategory } from '../../domain/models/academy';

export type LearnSectionTab = 'batches' | 'videos' | 'notes';
export type PracticeSectionTab = 'quizzes' | 'tests';

export type MainTabParamList = {
  HomeTab: undefined;
  LearnTab:
    | {
        initialSection?: LearnSectionTab;
        initialCategory?: SubjectCategory;
        categoryFilter?: string;
      }
    | undefined;
  PracticeTab:
    | {
        initialSection?: PracticeSectionTab;
      }
    | undefined;
  ProgressTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Welcome: undefined;
  Login: undefined;
  Register: undefined;
  OtpVerification: {
    phone: string;
    fullName?: string;
    level?: string;
  };
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  CourseDetail: { courseId: string };
  LessonPlayer: {
    courseId?: string;
    title: string;
    subtitle: string;
    durationLabel: string;
    language?: string;
    summary?: string;
    keyPoints?: string[];
    isPublic?: boolean;
  };
  FacultyList: undefined;
  FacultyProfile: { facultyId: string };
  NotesLibrary: undefined;
  NotesViewer: {
    noteId?: string;
    title: string;
    subject?: string;
  };
  QuizRunner: { quizId: string };
  QuizResult: {
    quizId: string;
    quizTitle: string;
    score: number;
    totalQuestions: number;
    wrongCount: number;
    timeTaken: string;
  };
  CourseProgress: { courseId: string };
  StreakAttendance: undefined;
  Certificates: undefined;
  Checkout: { courseIds?: string[] } | undefined;
  PaymentMethod: {
    totalAmount: number;
    courseTitles: string[];
  };
  PaymentConfirm: {
    method: 'jazzcash' | 'easypaisa';
    totalAmount: number;
    courseTitles: string[];
  };
  PaymentSuccess: {
    method: 'jazzcash' | 'easypaisa';
    totalAmount: number;
    transactionId: string;
    dateLabel: string;
    courseCount: number;
  };
  PaymentHistory: undefined;
  EditProfile: undefined;
  Settings: undefined;
  Notifications: undefined;
  HelpSupport: undefined;
};
