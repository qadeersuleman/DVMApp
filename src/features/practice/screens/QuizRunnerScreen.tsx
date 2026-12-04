import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  RotateCcw,
  XCircle,
} from 'lucide-react-native';
import type { RootStackParamList } from '../../../app/navigation/types';
import { useTheme } from '../../../app/providers/ThemeProvider';
import {
  ErrorState,
  GuestGateCard,
  Skeleton,
} from '../../../components/feedback/FeedbackStates';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppButton } from '../../../components/ui/AppButton';
import { AppText } from '../../../components/ui/AppText';
import { ProgressBar } from '../../../components/ui/ProgressBar';
import { normalizeError } from '../../../core/errors/appError';
import { getAccessMode, useAppStore } from '../../../core/state/appStore';
import { practiceRepository } from '../../../data/mock/mockRepositories';
import { queryKeys } from '../../../data/queryKeys';
import type { QuizSubmissionResult } from '../../../domain/models/academy';

type Props = NativeStackScreenProps<RootStackParamList, 'QuizRunner'>;

export function QuizRunnerScreen({ navigation, route }: Props) {
  const theme = useTheme();
  const { quizId } = route.params;
  const session = useAppStore(state => state.session);
  const addGuestQuizAttempt = useAppStore(state => state.addGuestQuizAttempt);
  const accessMode = getAccessMode(session);

  const [phase, setPhase] = useState<'intro' | 'active' | 'result'>('intro');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<QuizSubmissionResult | null>(null);

  const quizQuery = useQuery({
    queryKey: queryKeys.practice.detail(quizId),
    queryFn: () => practiceRepository.getAssessmentById(quizId),
  });

  const submitMutation = useMutation({
    mutationFn: () =>
      practiceRepository.submitAssessment({
        quizId,
        answers,
        accessMode,
      }),
    onSuccess: data => {
      setResult(data);
      setPhase('result');
      if (accessMode.kind === 'guest' && quizQuery.data) {
        addGuestQuizAttempt({
          id: `${quizId}-${Date.now()}`,
          quizId,
          quizTitle: quizQuery.data.title,
          score: data.score,
          totalQuestions: data.totalQuestions,
          completedAt: new Date().toISOString(),
        });
      }
    },
  });

  const assessment = quizQuery.data;

  const handleRestart = () => {
    setAnswers({});
    setQuestionIndex(0);
    setResult(null);
    setPhase('active');
  };

  return (
    <AppScreen
      scroll
      header={
        <View style={styles.topBar}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={styles.backBtn}
          >
            <ArrowLeft size={22} color={theme.colors.text} />
          </Pressable>
          <AppText variant="cardTitle" numberOfLines={1} style={styles.headerTitle}>
            {assessment?.title ?? 'Practice Assessment'}
          </AppText>
        </View>
      }
    >
      {quizQuery.isLoading ? (
        <View style={styles.gap}>
          <Skeleton height={120} borderRadius={16} />
          <Skeleton height={200} borderRadius={16} />
        </View>
      ) : quizQuery.isError || !assessment ? (
        <ErrorState
          message={
            quizQuery.error
              ? normalizeError(quizQuery.error).message
              : 'Assessment could not be found.'
          }
          onRetry={() => quizQuery.refetch()}
        />
      ) : !assessment.guestAllowed && accessMode.kind === 'guest' ? (
        <GuestGateCard
          title="Enrolled Batch Assessment"
          description="This full mock test is reserved for enrolled JST/PST learners. Sign in once Supabase auth is connected to unlock it."
          onSignInPress={() => navigation.navigate('Welcome')}
        />
      ) : phase === 'intro' ? (
        <View style={styles.gap}>
          <View
            style={[
              styles.card,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.md,
              },
            ]}
          >
            <AppText variant="caption" color={theme.colors.primaryDeep}>
              {assessment.category} • {assessment.targetExam}
            </AppText>
            <AppText variant="sectionTitle" style={styles.introTitle}>
              {assessment.title}
            </AppText>
            <AppText variant="bodySmall" muted>
              {assessment.questionCount} Questions •{' '}
              {assessment.durationMinutes
                ? `${assessment.durationMinutes} Minutes`
                : 'Untimed Practice'}
            </AppText>

            <View style={styles.instructionsList}>
              {assessment.instructions.map((line, i) => (
                <View key={i} style={styles.instructionRow}>
                  <Info size={15} color={theme.colors.primaryDeep} />
                  <AppText variant="bodySmall" style={styles.instructionText}>
                    {line}
                  </AppText>
                </View>
              ))}
            </View>
          </View>

          <AppButton
            label="Start Assessment"
            onPress={() => setPhase('active')}
            variant="primary"
            fullWidth
          />
        </View>
      ) : phase === 'active' ? (
        (() => {
          const currentQ = assessment.questions[questionIndex];
          if (!currentQ) {
            return null;
          }
          const selectedOpt = answers[currentQ.id];
          const isLast = questionIndex === assessment.questions.length - 1;
          const progress =
            (questionIndex + 1) / Math.max(1, assessment.questions.length);

          return (
            <View style={styles.gap}>
              <View style={styles.progressHeader}>
                <AppText variant="caption" muted>
                  Question {questionIndex + 1} of {assessment.questions.length}
                </AppText>
                <AppText variant="caption" color={theme.colors.primaryDeep}>
                  {Object.keys(answers).length} answered
                </AppText>
              </View>
              <ProgressBar progress={progress} />

              <View
                style={[
                  styles.card,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.md,
                  },
                ]}
              >
                <AppText variant="sectionTitle" style={styles.questionText}>
                  {currentQ.prompt}
                </AppText>

                <View style={styles.optionsList}>
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = selectedOpt === idx;
                    return (
                      <Pressable
                        key={idx}
                        onPress={() =>
                          setAnswers(prev => ({ ...prev, [currentQ.id]: idx }))
                        }
                        accessibilityRole="radio"
                        accessibilityState={{ selected: isSelected }}
                        style={[
                          styles.optionBtn,
                          {
                            backgroundColor: isSelected
                              ? theme.colors.primarySoft
                              : theme.colors.surfaceElevated,
                            borderColor: isSelected
                              ? theme.colors.primary
                              : theme.colors.border,
                            borderRadius: theme.radius.sm,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.optionBadge,
                            {
                              backgroundColor: isSelected
                                ? theme.colors.primary
                                : theme.colors.surface,
                              borderColor: isSelected
                                ? theme.colors.primary
                                : theme.colors.border,
                            },
                          ]}
                        >
                          <AppText
                            variant="caption"
                            color={
                              isSelected
                                ? theme.colors.onPrimary
                                : theme.colors.muted
                            }
                          >
                            {String.fromCharCode(65 + idx)}
                          </AppText>
                        </View>
                        <AppText variant="body" style={styles.optionLabel}>
                          {opt}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              {submitMutation.isError ? (
                <AppText variant="bodySmall" color={theme.colors.error}>
                  {normalizeError(submitMutation.error).message}
                </AppText>
              ) : null}

              <View style={styles.navRow}>
                <AppButton
                  label="Previous"
                  variant="outline"
                  disabled={questionIndex === 0}
                  onPress={() => setQuestionIndex(i => Math.max(0, i - 1))}
                  style={styles.navBtn}
                />
                {isLast ? (
                  <AppButton
                    label="Submit Quiz"
                    variant="primary"
                    loading={submitMutation.isPending}
                    onPress={() => submitMutation.mutate()}
                    style={styles.navBtn}
                  />
                ) : (
                  <AppButton
                    label="Next"
                    variant="primary"
                    onPress={() =>
                      setQuestionIndex(i =>
                        Math.min(assessment.questions.length - 1, i + 1),
                      )
                    }
                    style={styles.navBtn}
                  />
                )}
              </View>
            </View>
          );
        })()
      ) : result ? (
        <View style={styles.gap}>
          <View
            style={[
              styles.resultHero,
              {
                backgroundColor: theme.colors.brandBlack,
                borderRadius: theme.radius.lg,
              },
            ]}
          >
            <AppText variant="caption" color={theme.colors.primary}>
              {accessMode.kind === 'guest'
                ? 'TEMPORARY GUEST RESULT (LOCAL ONLY)'
                : 'ASSESSMENT SCORE'}
            </AppText>
            <AppText variant="display" color="#FFFFFF" style={styles.scoreNum}>
              {result.score} / {result.totalQuestions}
            </AppText>
            <AppText variant="bodySmall" color="#B5B5B5">
              {Math.round(
                (result.score / Math.max(1, result.totalQuestions)) * 100,
              )}
              % accuracy
            </AppText>
          </View>

          {result.reviewItems.map((item, idx) => {
            const isCorrect = item.selectedIndex === item.correctIndex;
            const questionObj = assessment.questions.find(
              q => q.id === item.questionId,
            );
            return (
              <View
                key={item.questionId}
                style={[
                  styles.card,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: isCorrect
                      ? theme.colors.successSoft
                      : theme.colors.errorSoft,
                    borderRadius: theme.radius.md,
                  },
                ]}
              >
                <View style={styles.reviewHead}>
                  {isCorrect ? (
                    <CheckCircle2 size={18} color={theme.colors.success} />
                  ) : (
                    <XCircle size={18} color={theme.colors.error} />
                  )}
                  <AppText variant="bodyMedium" style={styles.reviewPrompt}>
                    {idx + 1}. {item.prompt}
                  </AppText>
                </View>
                <AppText variant="caption" color={theme.colors.success}>
                  Correct:{' '}
                  {questionObj?.options[item.correctIndex] ??
                    `Option ${item.correctIndex + 1}`}
                </AppText>
                <AppText variant="bodySmall" muted style={styles.explanation}>
                  {item.explanation}
                </AppText>
              </View>
            );
          })}

          <AppButton
            label="Retry Assessment"
            onPress={handleRestart}
            variant="outline"
            leftIcon={<RotateCcw size={16} color={theme.colors.text} />}
            fullWidth
          />
          <AppButton
            label="Back to Practice"
            onPress={() => navigation.goBack()}
            variant="primary"
            fullWidth
          />
        </View>
      ) : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
  },
  gap: {
    gap: 14,
  },
  card: {
    borderWidth: 1,
    padding: 16,
  },
  introTitle: {
    marginTop: 6,
    marginBottom: 4,
  },
  instructionsList: {
    marginTop: 14,
    gap: 10,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  instructionText: {
    flex: 1,
    marginLeft: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  questionText: {
    marginBottom: 16,
  },
  optionsList: {
    gap: 10,
  },
  optionBtn: {
    borderWidth: 1,
    padding: 12,
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  optionLabel: {
    flex: 1,
  },
  navRow: {
    flexDirection: 'row',
    gap: 10,
  },
  navBtn: {
    flex: 1,
  },
  resultHero: {
    padding: 22,
    alignItems: 'center',
  },
  scoreNum: {
    marginVertical: 6,
  },
  reviewHead: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  reviewPrompt: {
    flex: 1,
    marginLeft: 8,
  },
  explanation: {
    marginTop: 4,
  },
});
