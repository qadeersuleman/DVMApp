import React, { useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  BookOpen,
  ClipboardCheck,
  FileText,
  Megaphone,
  MessageCircle,
  PlayCircle,
  Sparkles,
  Timer,
} from 'lucide-react-native';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { useTheme } from '../../../app/providers/ThemeProvider';
import { ErrorState, Skeleton } from '../../../components/feedback/FeedbackStates';
import { AppScreen } from '../../../components/layout/AppScreen';
import { SearchField } from '../../../components/ui/AppInput';
import { AppText } from '../../../components/ui/AppText';
import { Avatar, SectionHeader } from '../../../components/ui/SectionHeader';
import { CategoryChip } from '../../../components/ui/CategoryChip';
import { CourseCard } from '../../../components/ui/CourseCard';
import { appConfig } from '../../../core/config/appConfig';
import { normalizeError } from '../../../core/errors/appError';
import { useAppStore } from '../../../core/state/appStore';
import { queryKeys } from '../../../data/queryKeys';
import { courseRepository } from '../../../data/mock/mockRepositories';
import type { SubjectCategory } from '../../../domain/models/academy';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'HomeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

const QUICK_SUBJECTS: SubjectCategory[] = [
  'Science',
  'Physics',
  'Biology',
  'Chemistry',
  'Mathematics',
  'English',
  'Test Prep',
];

export function HomeScreen({ navigation }: Props) {
  const theme = useTheme();
  const session = useAppStore(state => state.session);
  const guestBookmarks = useAppStore(state => state.guestBookmarks);
  const toggleGuestBookmark = useAppStore(state => state.toggleGuestBookmark);
  const [searchDraft, setSearchDraft] = useState('');

  const featuredQuery = useQuery({
    queryKey: queryKeys.courses.featured,
    queryFn: () => courseRepository.listFeaturedCourses(),
  });

  const announcementsQuery = useQuery({
    queryKey: queryKeys.courses.announcements,
    queryFn: () => courseRepository.listAnnouncements(),
  });

  const isGuest = session?.kind !== 'authenticated';

  const handleRefresh = () => {
    featuredQuery.refetch();
    announcementsQuery.refetch();
  };

  return (
    <AppScreen
      scroll
      refreshing={featuredQuery.isRefetching}
      onRefresh={handleRefresh}
    >
      {/* Top Greeting Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerText}>
          <AppText variant="caption" color={theme.colors.primaryDeep}>
            {isGuest ? 'GUEST EXPLORER MODE' : 'REGISTERED LEARNER'}
          </AppText>
          <AppText variant="screenTitle">Dreams Academy</AppText>
        </View>
        <Pressable
          onPress={() => navigation.navigate('ProfileTab')}
          accessibilityRole="button"
          accessibilityLabel="Open profile"
        >
          <Avatar name="Guest Learner" highlighted />
        </Pressable>
      </View>

      {/* Search Entry */}
      <SearchField
        value={searchDraft}
        onChangeText={setSearchDraft}
        placeholder="Search Physics, STS, JST, Notes..."
        onSubmitEditing={() => {
          navigation.navigate('LearnTab', { initialSection: 'batches' });
        }}
        containerStyle={styles.searchBox}
      />

      {/* Discovery Hero Card */}
      <View
        style={[
          styles.heroCard,
          {
            backgroundColor: theme.colors.brandBlack,
            borderColor: theme.colors.brandCharcoal,
            borderRadius: theme.radius.lg,
          },
        ]}
      >
        <View style={styles.heroTop}>
          <View
            style={[
              styles.heroPill,
              {
                backgroundColor: theme.colors.brandCharcoal,
                borderRadius: theme.radius.pill,
              },
            ]}
          >
            <Sparkles size={13} color={theme.colors.primary} />
            <AppText
              variant="caption"
              color={theme.colors.primary}
              style={styles.heroPillText}
            >
              STBB • STS / IBA Sukkur • JST / PST
            </AppText>
          </View>
        </View>

        <AppText variant="sectionTitle" color="#FFFFFF" style={styles.heroTitle}>
          Start Learning Science & Exam Prep
        </AppText>
        <AppText variant="bodySmall" color="#B5B5B5" style={styles.heroDesc}>
          Watch public lectures, revise with STBB notes, and test yourself with
          daily MCQs.
        </AppText>

        <View style={styles.heroActions}>
          <Pressable
            onPress={() =>
              navigation.navigate('LearnTab', { initialSection: 'batches' })
            }
            accessibilityRole="button"
            style={[
              styles.heroPrimaryBtn,
              {
                backgroundColor: theme.colors.primary,
                borderRadius: theme.radius.sm,
              },
            ]}
          >
            <AppText variant="label" color={theme.colors.onPrimary}>
              Explore Batches
            </AppText>
          </Pressable>
          <Pressable
            onPress={() =>
              navigation.navigate('PracticeTab', { initialSection: 'quizzes' })
            }
            accessibilityRole="button"
            style={[
              styles.heroSecondaryBtn,
              {
                borderColor: '#444444',
                borderRadius: theme.radius.sm,
              },
            ]}
          >
            <AppText variant="label" color="#FFFFFF">
              Daily Quiz
            </AppText>
          </Pressable>
        </View>
      </View>

      {/* Quick Access Grid */}
      <SectionHeader title="Quick Access" style={styles.sectionSpacer} />
      <View style={styles.quickGrid}>
        <QuickActionTile
          label="Videos"
          subtitle="Lectures"
          icon={<PlayCircle size={22} color={theme.colors.primaryDeep} />}
          onPress={() =>
            navigation.navigate('LearnTab', { initialSection: 'videos' })
          }
        />
        <QuickActionTile
          label="Notes"
          subtitle="PDF & Diagrams"
          icon={<FileText size={22} color={theme.colors.primaryDeep} />}
          onPress={() =>
            navigation.navigate('LearnTab', { initialSection: 'notes' })
          }
        />
        <QuickActionTile
          label="Daily Quiz"
          subtitle="Quick MCQs"
          icon={<ClipboardCheck size={22} color={theme.colors.primaryDeep} />}
          onPress={() =>
            navigation.navigate('PracticeTab', { initialSection: 'quizzes' })
          }
        />
        <QuickActionTile
          label="Mock Tests"
          subtitle="Timed Prep"
          icon={<Timer size={22} color={theme.colors.primaryDeep} />}
          onPress={() =>
            navigation.navigate('PracticeTab', { initialSection: 'tests' })
          }
        />
      </View>

      {/* Subject Shortcuts */}
      <SectionHeader
        title="Subjects & Targets"
        actionLabel="All"
        onActionPress={() =>
          navigation.navigate('LearnTab', { initialSection: 'batches' })
        }
        style={styles.sectionSpacer}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsScroll}
      >
        {QUICK_SUBJECTS.map(subject => (
          <CategoryChip
            key={subject}
            label={subject}
            onPress={() =>
              navigation.navigate('LearnTab', {
                initialSection: 'batches',
                initialCategory: subject,
              })
            }
            leftIcon={<BookOpen size={14} color={theme.colors.primaryDeep} />}
            style={styles.chipItem}
          />
        ))}
      </ScrollView>

      {/* Featured Batches */}
      <SectionHeader
        title="Featured Batches"
        subtitle="Curated from Dreams Virtual Academy"
        actionLabel="See all"
        onActionPress={() =>
          navigation.navigate('LearnTab', { initialSection: 'batches' })
        }
        style={styles.sectionSpacer}
      />

      {featuredQuery.isLoading ? (
        <View style={styles.skeletonGroup}>
          <Skeleton height={160} borderRadius={16} />
          <Skeleton height={160} borderRadius={16} />
        </View>
      ) : featuredQuery.isError ? (
        <ErrorState
          message={normalizeError(featuredQuery.error).message}
          onRetry={() => featuredQuery.refetch()}
        />
      ) : (
        (featuredQuery.data ?? []).map(course => (
          <CourseCard
            key={course.id}
            course={course}
            bookmarked={guestBookmarks.includes(course.id)}
            onToggleBookmark={() => toggleGuestBookmark(course.id)}
            onPress={() =>
              navigation.navigate('CourseDetail', { courseId: course.id })
            }
          />
        ))
      )}

      {/* Academy Announcements */}
      <SectionHeader title="Academy Notices" style={styles.sectionSpacer} />
      {(announcementsQuery.data ?? []).map(notice => (
        <View
          key={notice.id}
          style={[
            styles.noticeCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
            },
          ]}
        >
          <View style={styles.noticeHeader}>
            <Megaphone size={16} color={theme.colors.primaryDeep} />
            <AppText
              variant="caption"
              color={theme.colors.primaryDeep}
              style={styles.noticeTag}
            >
              {notice.publishedLabel}
            </AppText>
          </View>
          <AppText variant="cardTitle" style={styles.noticeTitle}>
            {notice.title}
          </AppText>
          <AppText variant="bodySmall" muted>
            {notice.body}
          </AppText>
        </View>
      ))}

      {/* Support Card */}
      <Pressable
        onPress={() => {
          Linking.openURL(appConfig.whatsappSupportUrl).catch(() => {});
        }}
        accessibilityRole="button"
        accessibilityLabel="Contact academy admission support on WhatsApp"
        style={[
          styles.supportCard,
          {
            backgroundColor: theme.colors.primarySoft,
            borderColor: theme.colors.primary,
            borderRadius: theme.radius.md,
          },
        ]}
      >
        <MessageCircle size={22} color={theme.colors.primaryDeep} />
        <View style={styles.supportText}>
          <AppText variant="cardTitle">Need Batch or Admission Help?</AppText>
          <AppText variant="bodySmall" muted>
            Reach Dreams Academy support on WhatsApp for fees & timings.
          </AppText>
        </View>
      </Pressable>
    </AppScreen>
  );
}

function QuickActionTile({
  label,
  subtitle,
  icon,
  onPress,
}: {
  label: string;
  subtitle: string;
  icon: React.ReactNode;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label} - ${subtitle}`}
      style={({ pressed }) => [
        styles.quickTile,
        {
          backgroundColor: pressed
            ? theme.colors.surfaceElevated
            : theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md,
        },
      ]}
    >
      <View
        style={[
          styles.quickIconWrap,
          { backgroundColor: theme.colors.primarySoft },
        ]}
      >
        {icon}
      </View>
      <AppText variant="cardTitle" style={styles.quickLabel}>
        {label}
      </AppText>
      <AppText variant="caption" muted>
        {subtitle}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  headerText: {
    flex: 1,
  },
  searchBox: {
    marginBottom: 16,
  },
  heroCard: {
    padding: 18,
    borderWidth: 1,
  },
  heroTop: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  heroPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  heroPillText: {
    marginLeft: 6,
  },
  heroTitle: {
    marginBottom: 6,
  },
  heroDesc: {
    lineHeight: 20,
    marginBottom: 16,
  },
  heroActions: {
    flexDirection: 'row',
    gap: 10,
  },
  heroPrimaryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    minHeight: 42,
    justifyContent: 'center',
  },
  heroSecondaryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    minHeight: 42,
    borderWidth: 1,
    justifyContent: 'center',
  },
  sectionSpacer: {
    marginTop: 22,
    marginBottom: 12,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  quickTile: {
    width: '48.4%',
    borderWidth: 1,
    padding: 14,
  },
  quickIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  quickLabel: {
    fontSize: 15,
    marginBottom: 2,
  },
  chipsScroll: {
    paddingVertical: 2,
  },
  chipItem: {
    marginRight: 8,
  },
  skeletonGroup: {
    gap: 12,
  },
  noticeCard: {
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  noticeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  noticeTag: {
    marginLeft: 6,
  },
  noticeTitle: {
    marginBottom: 4,
  },
  supportCard: {
    borderWidth: 1,
    padding: 16,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  supportText: {
    flex: 1,
    marginLeft: 12,
  },
});
