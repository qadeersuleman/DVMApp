import React, { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock3,
  GraduationCap,
  MessageCircle,
} from 'lucide-react-native';
import type { RootStackParamList } from '../../../app/navigation/types';
import { useTheme } from '../../../app/providers/ThemeProvider';
import {
  ErrorState,
  Skeleton,
} from '../../../components/feedback/FeedbackStates';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppButton } from '../../../components/ui/AppButton';
import { AppText } from '../../../components/ui/AppText';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { LessonRow } from '../../../components/ui/LessonRow';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { appConfig } from '../../../core/config/appConfig';
import { normalizeError } from '../../../core/errors/appError';
import { useAppStore } from '../../../core/state/appStore';
import { courseRepository } from '../../../data/mock/mockRepositories';
import { queryKeys } from '../../../data/queryKeys';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseDetail'>;

export function CourseDetailScreen({ navigation, route }: Props) {
  const theme = useTheme();
  const { courseId } = route.params;
  const guestBookmarks = useAppStore(state => state.guestBookmarks);
  const toggleGuestBookmark = useAppStore(state => state.toggleGuestBookmark);
  const [lockedSheetVisible, setLockedSheetVisible] = useState(false);

  const courseQuery = useQuery({
    queryKey: queryKeys.courses.detail(courseId),
    queryFn: () => courseRepository.getCourseById(courseId),
  });

  const course = courseQuery.data;
  const isBookmarked = guestBookmarks.includes(courseId);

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
            style={styles.iconBtn}
          >
            <ArrowLeft size={22} color={theme.colors.text} />
          </Pressable>
          <AppText variant="cardTitle" numberOfLines={1} style={styles.topTitle}>
            Batch Details
          </AppText>
          <Pressable
            onPress={() => toggleGuestBookmark(courseId)}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={
              isBookmarked ? 'Remove bookmark' : 'Bookmark batch'
            }
            style={styles.iconBtn}
          >
            <Bookmark
              size={20}
              color={
                isBookmarked ? theme.colors.primaryDeep : theme.colors.muted
              }
              fill={isBookmarked ? theme.colors.primaryDeep : 'transparent'}
            />
          </Pressable>
        </View>
      }
    >
      {courseQuery.isLoading ? (
        <View style={styles.gap}>
          <Skeleton height={170} borderRadius={20} />
          <Skeleton height={110} borderRadius={16} />
          <Skeleton height={180} borderRadius={16} />
        </View>
      ) : courseQuery.isError || !course ? (
        <ErrorState
          message={
            courseQuery.error
              ? normalizeError(courseQuery.error).message
              : 'Course not found.'
          }
          onRetry={() => courseQuery.refetch()}
        />
      ) : (
        <View style={styles.gap}>
          {/* Hero */}
          <View
            style={[
              styles.hero,
              {
                backgroundColor: theme.colors.brandBlack,
                borderRadius: theme.radius.lg,
              },
            ]}
          >
            <View
              style={[
                styles.catBadge,
                {
                  backgroundColor: theme.colors.brandCharcoal,
                  borderRadius: theme.radius.pill,
                },
              ]}
            >
              <AppText variant="caption" color={theme.colors.primary}>
                {course.category} • {course.targetExamOrClass}
              </AppText>
            </View>
            <AppText variant="screenTitle" color="#FFFFFF" style={styles.title}>
              {course.title}
            </AppText>
            <AppText variant="bodySmall" color="#B5B5B5">
              {course.summary}
            </AppText>

            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Clock3 size={15} color={theme.colors.primary} />
                <AppText variant="caption" color="#FFFFFF" style={styles.metaText}>
                  {course.durationLabel}
                </AppText>
              </View>
              <View style={styles.metaItem}>
                <GraduationCap size={15} color={theme.colors.primary} />
                <AppText variant="caption" color="#FFFFFF" style={styles.metaText}>
                  {course.deliveryMode}
                </AppText>
              </View>
            </View>
          </View>

          {/* Learning Outcomes */}
          <SectionHeader title="What You Will Learn" />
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
            {course.outcomes.map((outcome, idx) => (
              <View key={idx} style={styles.outcomeRow}>
                <CheckCircle2 size={16} color={theme.colors.success} />
                <AppText variant="bodySmall" style={styles.outcomeText}>
                  {outcome}
                </AppText>
              </View>
            ))}
          </View>

          {/* Curriculum */}
          <SectionHeader
            title="Curriculum Preview"
            subtitle={`${course.lessons.length} lessons`}
          />
          <View>
            {course.lessons.map((lesson, index) => (
              <LessonRow
                key={lesson.id}
                index={index + 1}
                title={lesson.title}
                durationLabel={lesson.durationLabel}
                isPublicPreview={lesson.isPublicPreview}
                onPress={() => {
                  if (!lesson.isPublicPreview) {
                    setLockedSheetVisible(true);
                    return;
                  }
                  navigation.navigate('LessonPlayer', {
                    title: lesson.title,
                    subtitle: course.title,
                    durationLabel: lesson.durationLabel,
                    language: lesson.language,
                    summary: lesson.summary,
                    keyPoints: lesson.keyPoints,
                    isPublic: true,
                  });
                }}
              />
            ))}
          </View>

          {/* Admission Support */}
          <AppButton
            label="Ask Admission Details on WhatsApp"
            onPress={() => {
              Linking.openURL(appConfig.whatsappSupportUrl).catch(() => {});
            }}
            variant="primary"
            fullWidth
            leftIcon={
              <MessageCircle size={18} color={theme.colors.onPrimary} />
            }
          />
        </View>
      )}

      <BottomSheet
        visible={lockedSheetVisible}
        onClose={() => setLockedSheetVisible(false)}
        title="Enrolled Batch Lesson"
      >
        <View style={styles.sheetBody}>
          <AppText variant="bodySmall" muted>
            This lesson requires batch enrolment. You can watch all lessons
            marked Free Preview as a Guest, or contact Dreams Academy on WhatsApp
            for admission.
          </AppText>
          <AppButton
            label="Contact Admission Support"
            onPress={() => {
              setLockedSheetVisible(false);
              Linking.openURL(appConfig.whatsappSupportUrl).catch(() => {});
            }}
            variant="primary"
            fullWidth
          />
        </View>
      </BottomSheet>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  iconBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topTitle: {
    flex: 1,
    textAlign: 'center',
  },
  gap: {
    gap: 16,
  },
  hero: {
    padding: 20,
  },
  catBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
  },
  title: {
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 14,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    marginLeft: 6,
  },
  card: {
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  outcomeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  outcomeText: {
    flex: 1,
    marginLeft: 8,
  },
  sheetBody: {
    gap: 14,
  },
});
