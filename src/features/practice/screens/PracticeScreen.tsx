import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ClipboardCheck, Clock3, Lock, PlayCircle } from 'lucide-react-native';
import type {
  MainTabParamList,
  PracticeSectionTab,
  RootStackParamList,
} from '../../../app/navigation/types';
import { useTheme } from '../../../app/providers/ThemeProvider';
import {
  EmptyState,
  ErrorState,
  Skeleton,
} from '../../../components/feedback/FeedbackStates';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppText } from '../../../components/ui/AppText';
import { normalizeError } from '../../../core/errors/appError';
import { practiceRepository } from '../../../data/mock/mockRepositories';
import { queryKeys } from '../../../data/queryKeys';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'PracticeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function PracticeScreen({ navigation, route }: Props) {
  const theme = useTheme();
  const [section, setSection] = useState<PracticeSectionTab>(
    route.params?.initialSection ?? 'quizzes',
  );

  useEffect(() => {
    if (route.params?.initialSection) {
      setSection(route.params.initialSection);
    }
  }, [route.params?.initialSection]);

  const kind = section === 'quizzes' ? 'daily_quiz' : 'mock_test';

  const assessmentsQuery = useQuery({
    queryKey: queryKeys.practice.list(kind),
    queryFn: () => practiceRepository.listAssessments(kind),
  });

  return (
    <AppScreen padded={false}>
      <View style={styles.topArea}>
        <AppText variant="screenTitle" style={styles.title}>
          Practice
        </AppText>
        <AppText variant="bodySmall" muted style={styles.subtitle}>
          Test your STBB, English, and STS / JST readiness with instant review.
        </AppText>

        <View
          style={[
            styles.segmentWrap,
            {
              backgroundColor: theme.colors.surfaceElevated,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
            },
          ]}
        >
          {(
            [
              { key: 'quizzes', label: 'Daily Quizzes' },
              { key: 'tests', label: 'Mock Tests' },
            ] as const
          ).map(tab => {
            const active = section === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setSection(tab.key)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                style={[
                  styles.segmentBtn,
                  {
                    backgroundColor: active
                      ? theme.colors.brandBlack
                      : 'transparent',
                    borderRadius: theme.radius.sm,
                  },
                ]}
              >
                <AppText
                  variant="label"
                  color={active ? theme.colors.primary : theme.colors.muted}
                >
                  {tab.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>

      {assessmentsQuery.isLoading ? (
        <View style={styles.listPad}>
          <Skeleton height={130} borderRadius={16} />
          <Skeleton height={130} borderRadius={16} />
        </View>
      ) : assessmentsQuery.isError ? (
        <View style={styles.listPad}>
          <ErrorState
            message={normalizeError(assessmentsQuery.error).message}
            onRetry={() => assessmentsQuery.refetch()}
          />
        </View>
      ) : (
        <FlatList
          data={assessmentsQuery.data ?? []}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listPad}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              title="No assessments here yet"
              description="Check back soon for new quizzes and mock tests."
            />
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                navigation.navigate('QuizRunner', { quizId: item.id })
              }
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: pressed
                    ? theme.colors.surfaceElevated
                    : theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radius.md,
                },
              ]}
            >
              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.catPill,
                    {
                      backgroundColor: theme.colors.primarySoft,
                      borderRadius: theme.radius.pill,
                    },
                  ]}
                >
                  <AppText variant="caption" color={theme.colors.primaryDeep}>
                    {item.category}
                  </AppText>
                </View>
                <View style={styles.accessRow}>
                  {item.guestAllowed ? (
                    <PlayCircle size={15} color={theme.colors.success} />
                  ) : (
                    <Lock size={15} color={theme.colors.warning} />
                  )}
                  <AppText
                    variant="caption"
                    color={
                      item.guestAllowed
                        ? theme.colors.success
                        : theme.colors.warning
                    }
                    style={styles.accessText}
                  >
                    {item.guestAllowed ? 'Guest Open' : 'Enrolled Only'}
                  </AppText>
                </View>
              </View>

              <AppText variant="cardTitle" style={styles.cardTitle}>
                {item.title}
              </AppText>
              <AppText variant="bodySmall" muted>
                {item.targetExam}
              </AppText>

              <View style={styles.metaFooter}>
                <View style={styles.metaItem}>
                  <ClipboardCheck size={14} color={theme.colors.muted} />
                  <AppText variant="caption" muted style={styles.metaText}>
                    {item.questionCount} MCQs
                  </AppText>
                </View>
                <View style={styles.metaItem}>
                  <Clock3 size={14} color={theme.colors.muted} />
                  <AppText variant="caption" muted style={styles.metaText}>
                    {item.durationMinutes
                      ? `${item.durationMinutes} min`
                      : 'Untimed'}
                  </AppText>
                </View>
              </View>
            </Pressable>
          )}
        />
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  topArea: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  title: {
    marginBottom: 4,
  },
  subtitle: {
    marginBottom: 14,
  },
  segmentWrap: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 4,
    marginBottom: 8,
  },
  segmentBtn: {
    flex: 1,
    minHeight: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listPad: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 28,
    gap: 12,
  },
  card: {
    borderWidth: 1,
    padding: 16,
    marginBottom: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  catPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  accessRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accessText: {
    marginLeft: 5,
  },
  cardTitle: {
    marginBottom: 4,
  },
  metaFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    marginLeft: 5,
  },
});
