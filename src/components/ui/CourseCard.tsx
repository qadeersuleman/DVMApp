import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Bookmark, Clock3, GraduationCap, Lock } from 'lucide-react-native';
import { useTheme } from '../../app/providers/ThemeProvider';
import { useReducedMotion } from '../../core/hooks/useCommon';
import type { Course } from '../../domain/models/academy';
import { AppText } from './AppText';

export interface CourseCardProps {
  course: Course;
  onPress: () => void;
  bookmarked?: boolean;
  onToggleBookmark?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CourseCard({
  course,
  onPress,
  bookmarked = false,
  onToggleBookmark,
}: CourseCardProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => {
        if (!reducedMotion) {
          scale.value = withTiming(0.98, { duration: 100 });
        }
      }}
      onPressOut={() => {
        if (!reducedMotion) {
          scale.value = withTiming(1, { duration: 120 });
        }
      }}
      accessibilityRole="button"
      accessibilityLabel={`${course.title}, ${course.category}`}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md,
        },
        animStyle,
      ]}
    >
      <View
        style={[
          styles.banner,
          {
            backgroundColor: theme.colors.brandBlack,
            borderRadius: theme.radius.sm,
          },
        ]}
      >
        <View style={styles.bannerTop}>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: theme.colors.brandCharcoal,
                borderRadius: theme.radius.pill,
              },
            ]}
          >
            <AppText variant="caption" color={theme.colors.primary}>
              {course.category}
            </AppText>
          </View>
          {onToggleBookmark ? (
            <Pressable
              onPress={onToggleBookmark}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={
                bookmarked ? 'Remove bookmark' : 'Save bookmark'
              }
              style={styles.bookmarkBtn}
            >
              <Bookmark
                size={18}
                color={bookmarked ? theme.colors.primary : '#B5B5B5'}
                fill={bookmarked ? theme.colors.primary : 'transparent'}
              />
            </Pressable>
          ) : null}
        </View>
        <View style={styles.bannerBottom}>
          <GraduationCap size={20} color={theme.colors.primary} />
          <AppText
            variant="caption"
            color="#FFFFFF"
            style={styles.bannerLevel}
          >
            {course.targetExamOrClass}
          </AppText>
        </View>
      </View>

      <View style={styles.body}>
        <AppText variant="cardTitle" numberOfLines={2}>
          {course.title}
        </AppText>
        <AppText
          variant="bodySmall"
          muted
          numberOfLines={2}
          style={styles.summary}
        >
          {course.summary}
        </AppText>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Clock3 size={14} color={theme.colors.muted} />
            <AppText variant="caption" muted style={styles.metaText}>
              {course.durationLabel}
            </AppText>
          </View>
          <View
            style={[
              styles.accessPill,
              {
                backgroundColor:
                  course.accessPolicy === 'public'
                    ? theme.colors.successSoft
                    : theme.colors.primarySoft,
                borderRadius: theme.radius.pill,
              },
            ]}
          >
            {course.accessPolicy === 'enrolled' ? (
              <Lock size={11} color={theme.colors.primaryDeep} />
            ) : null}
            <AppText
              variant="caption"
              color={
                course.accessPolicy === 'public'
                  ? theme.colors.success
                  : theme.colors.primaryDeep
              }
              style={
                course.accessPolicy === 'enrolled'
                  ? styles.accessTextWithIcon
                  : undefined
              }
            >
              {course.accessPolicy === 'public'
                ? 'Public Preview'
                : 'Batch Enrolment'}
            </AppText>
          </View>
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 12,
    marginBottom: 12,
  },
  banner: {
    padding: 12,
    minHeight: 84,
    justifyContent: 'space-between',
  },
  bannerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  bookmarkBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  bannerLevel: {
    marginLeft: 8,
  },
  body: {
    paddingTop: 12,
  },
  summary: {
    marginTop: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    marginLeft: 5,
  },
  accessPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  accessTextWithIcon: {
    marginLeft: 4,
  },
});
