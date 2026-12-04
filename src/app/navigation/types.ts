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
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  CourseDetail: { courseId: string };
  LessonPlayer: {
    title: string;
    subtitle: string;
    durationLabel: string;
    language: string;
    summary: string;
    keyPoints: string[];
    isPublic: boolean;
  };
  QuizRunner: { quizId: string };
};
