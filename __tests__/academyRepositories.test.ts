import { useAppStore } from '../src/core/state/appStore';
import {
  courseRepository,
  practiceRepository,
} from '../src/data/mock/mockRepositories';

describe('Dreams Academy Repositories & Guest State', () => {
  beforeEach(() => {
    useAppStore.getState().signOut();
    useAppStore.getState().setOfflineSimulated(false);
  });

  it('filters courses by category and search term', async () => {
    const stsPage = await courseRepository.listCourses({
      category: 'Test Prep',
      search: 'STS',
    });

    expect(stsPage.items.length).toBe(1);
    expect(stsPage.items[0]?.id).toBe('course-sts-jst');
  });

  it('grades public quiz submissions and returns explanations', async () => {
    const result = await practiceRepository.submitAssessment({
      quizId: 'quiz-daily-science',
      answers: {
        q1: 1, // Mitochondrion
        q2: 2, // Newton
        q3: 2, // Nitrogen
        q4: 2, // 7
        q5: 0, // Chloroplast
      },
      accessMode: { kind: 'guest' },
    });

    expect(result.score).toBe(5);
    expect(result.totalQuestions).toBe(5);
    expect(result.reviewItems).toHaveLength(5);
  });

  it('blocks guest submission for enrolled-only mock tests', async () => {
    await expect(
      practiceRepository.submitAssessment({
        quizId: 'mock-jst-enrolled',
        answers: {},
        accessMode: { kind: 'guest' },
      }),
    ).rejects.toThrow(/enrolled account/i);
  });

  it('enters guest mode cleanly and records local-only quiz attempts', () => {
    const store = useAppStore.getState();
    store.enterAsGuest();

    expect(useAppStore.getState().session?.kind).toBe('guest');

    store.addGuestQuizAttempt({
      id: 'attempt-1',
      quizId: 'quiz-daily-science',
      quizTitle: 'Daily Science & STBB Quick Quiz',
      score: 4,
      totalQuestions: 5,
      completedAt: new Date().toISOString(),
    });

    const attempts = useAppStore.getState().guestQuizAttempts;
    expect(attempts).toHaveLength(1);
    expect(attempts[0]?.isLocalOnly).toBe(true);
  });
});
