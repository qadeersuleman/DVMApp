import { AppError } from '../../core/errors/appError';
import { useAppStore } from '../../core/state/appStore';
import type {
  CourseListParams,
  CoursePage,
  PracticeAssessment,
  QuizSubmissionResult,
  StudyNote,
  SubjectCategory,
  VideoLecture,
} from '../../domain/models/academy';
import type {
  CourseRepository,
  NotesRepository,
  PracticeRepository,
  VideoRepository,
} from '../../domain/repositories/academyRepositories';
import {
  MOCK_ANNOUNCEMENTS,
  MOCK_ANSWER_KEYS,
  MOCK_ASSESSMENTS,
  MOCK_COURSES,
  MOCK_NOTES,
  MOCK_VIDEOS,
} from './mockAcademyData';

function assertOnlineIfSimulated() {
  if (useAppStore.getState().isOfflineSimulated) {
    throw new AppError(
      'You are currently in simulated offline mode. Turn off offline simulation in Profile to refresh.',
      'network',
      true,
    );
  }
}

async function simulateLatency(ms = 180) {
  await new Promise<void>(resolve => setTimeout(() => resolve(), ms));
}

export class MockCourseRepository implements CourseRepository {
  async listCourses(params: CourseListParams): Promise<CoursePage> {
    assertOnlineIfSimulated();
    await simulateLatency(160);

    const search = params.search?.trim().toLowerCase() ?? '';
    const category = params.category ?? 'All';
    const page = params.page ?? 1;
    const pageSize = params.pageSize ?? 10;

    const filtered = MOCK_COURSES.filter(course => {
      const matchesCategory =
        category === 'All' || course.category === category;
      const matchesSearch =
        !search ||
        course.title.toLowerCase().includes(search) ||
        course.summary.toLowerCase().includes(search) ||
        course.targetExamOrClass.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });

    const start = (page - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize);

    return {
      items,
      total: filtered.length,
      page,
      hasMore: start + items.length < filtered.length,
    };
  }

  async getCourseById(id: string) {
    assertOnlineIfSimulated();
    await simulateLatency(120);
    return MOCK_COURSES.find(c => c.id === id) ?? null;
  }

  async listFeaturedCourses() {
    assertOnlineIfSimulated();
    await simulateLatency(140);
    return MOCK_COURSES.filter(c => c.featured);
  }

  async listAnnouncements() {
    assertOnlineIfSimulated();
    await simulateLatency(100);
    return MOCK_ANNOUNCEMENTS;
  }
}

export class MockVideoRepository implements VideoRepository {
  async listVideos(params: {
    search?: string;
    category?: SubjectCategory;
  }): Promise<VideoLecture[]> {
    assertOnlineIfSimulated();
    await simulateLatency(150);

    const search = params.search?.trim().toLowerCase() ?? '';
    const category = params.category ?? 'All';

    return MOCK_VIDEOS.filter(video => {
      const matchesCategory =
        category === 'All' || video.category === category;
      const matchesSearch =
        !search ||
        video.title.toLowerCase().includes(search) ||
        video.topicTag.toLowerCase().includes(search) ||
        video.description.toLowerCase().includes(search);
      return matchesCategory && matchesSearch;
    });
  }

  async getVideoById(id: string): Promise<VideoLecture | null> {
    assertOnlineIfSimulated();
    await simulateLatency(120);
    return MOCK_VIDEOS.find(v => v.id === id) ?? null;
  }
}

export class MockNotesRepository implements NotesRepository {
  async listNotes(params: {
    search?: string;
    subject?: SubjectCategory;
  }): Promise<StudyNote[]> {
    assertOnlineIfSimulated();
    await simulateLatency(140);

    const search = params.search?.trim().toLowerCase() ?? '';
    const subject = params.subject ?? 'All';

    return MOCK_NOTES.filter(note => {
      const matchesSubject = subject === 'All' || note.subject === subject;
      const matchesSearch =
        !search ||
        note.title.toLowerCase().includes(search) ||
        note.classOrExam.toLowerCase().includes(search) ||
        note.resourceType.toLowerCase().includes(search);
      return matchesSubject && matchesSearch;
    });
  }
}

export class MockPracticeRepository implements PracticeRepository {
  async listAssessments(
    kind?: 'daily_quiz' | 'mock_test',
  ): Promise<PracticeAssessment[]> {
    assertOnlineIfSimulated();
    await simulateLatency(150);
    if (!kind) {
      return MOCK_ASSESSMENTS;
    }
    return MOCK_ASSESSMENTS.filter(item => item.kind === kind);
  }

  async getAssessmentById(id: string): Promise<PracticeAssessment | null> {
    assertOnlineIfSimulated();
    await simulateLatency(120);
    return MOCK_ASSESSMENTS.find(item => item.id === id) ?? null;
  }

  async submitAssessment(params: {
    quizId: string;
    answers: Record<string, number>;
    accessMode: { kind: 'guest' } | { kind: 'authenticated'; userId: string };
  }): Promise<QuizSubmissionResult> {
    assertOnlineIfSimulated();
    await simulateLatency(200);

    const assessment = MOCK_ASSESSMENTS.find(a => a.id === params.quizId);
    if (!assessment) {
      throw new AppError('Quiz not found.', 'not_found', false);
    }

    if (!assessment.guestAllowed && params.accessMode.kind === 'guest') {
      throw new AppError(
        'Please sign in with an enrolled account to submit this assessment.',
        'forbidden',
        false,
      );
    }

    const answerMap = MOCK_ANSWER_KEYS[params.quizId] ?? {};
    let score = 0;

    const reviewItems = assessment.questions.map(question => {
      const selected = params.answers[question.id] ?? null;
      const key = answerMap[question.id];
      const correctIndex = key?.correctIndex ?? 0;
      if (selected !== null && selected === correctIndex) {
        score += 1;
      }
      return {
        questionId: question.id,
        prompt: question.prompt,
        selectedIndex: selected,
        correctIndex,
        explanation: key?.explanation ?? 'Review STBB textbook concept.',
      };
    });

    return {
      quizId: assessment.id,
      score,
      totalQuestions: assessment.questions.length,
      reviewItems,
    };
  }
}

export const courseRepository = new MockCourseRepository();
export const videoRepository = new MockVideoRepository();
export const notesRepository = new MockNotesRepository();
export const practiceRepository = new MockPracticeRepository();
