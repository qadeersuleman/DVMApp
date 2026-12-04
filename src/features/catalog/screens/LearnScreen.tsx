import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FileText, Lock, Play, Sparkles } from 'lucide-react-native';
import type {
  LearnSectionTab,
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { useTheme } from '../../../app/providers/ThemeProvider';
import {
  EmptyState,
  ErrorState,
  Skeleton,
} from '../../../components/feedback/FeedbackStates';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppButton } from '../../../components/ui/AppButton';
import { SearchField } from '../../../components/ui/AppInput';
import { AppText } from '../../../components/ui/AppText';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { CategoryChip } from '../../../components/ui/CategoryChip';
import { CourseCard } from '../../../components/ui/CourseCard';
import { normalizeError } from '../../../core/errors/appError';
import { useDebounce } from '../../../core/hooks/useCommon';
import { useAppStore } from '../../../core/state/appStore';
import { SUBJECT_CATEGORIES } from '../../../data/mock/mockAcademyData';
import {
  courseRepository,
  notesRepository,
  videoRepository,
} from '../../../data/mock/mockRepositories';
import { queryKeys } from '../../../data/queryKeys';
import type { StudyNote, SubjectCategory } from '../../../domain/models/academy';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'LearnTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function LearnScreen({ navigation, route }: Props) {
  const theme = useTheme();
  const [section, setSection] = useState<LearnSectionTab>(
    route.params?.initialSection ?? 'batches',
  );
  const [category, setCategory] = useState<SubjectCategory>(
    route.params?.initialCategory ?? 'All',
  );
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 280);

  const [selectedNote, setSelectedNote] = useState<StudyNote | null>(null);
  const [guestGateVisible, setGuestGateVisible] = useState(false);

  const guestBookmarks = useAppStore(state => state.guestBookmarks);
  const toggleGuestBookmark = useAppStore(state => state.toggleGuestBookmark);

  useEffect(() => {
    if (route.params?.initialSection) {
      setSection(route.params.initialSection);
    }
    if (route.params?.initialCategory) {
      setCategory(route.params.initialCategory);
    }
  }, [route.params?.initialCategory, route.params?.initialSection]);

  const coursesQuery = useQuery({
    queryKey: queryKeys.courses.list({
      search: debouncedSearch,
      category,
      page: 1,
    }),
    queryFn: () =>
      courseRepository.listCourses({
        search: debouncedSearch,
        category,
        page: 1,
        pageSize: 20,
      }),
    enabled: section === 'batches',
  });

  const videosQuery = useQuery({
    queryKey: queryKeys.videos.list({ search: debouncedSearch, category }),
    queryFn: () =>
      videoRepository.listVideos({ search: debouncedSearch, category }),
    enabled: section === 'videos',
  });

  const notesQuery = useQuery({
    queryKey: queryKeys.notes.list({
      search: debouncedSearch,
      subject: category,
    }),
    queryFn: () =>
      notesRepository.listNotes({ search: debouncedSearch, subject: category }),
    enabled: section === 'notes',
  });

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
  };

  return (
    <AppScreen padded={false}>
      <View style={styles.topArea}>
        <AppText variant="screenTitle" style={styles.screenTitle}>
          Learn
        </AppText>

        {/* Segmented Control */}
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
              { key: 'batches', label: 'Batches' },
              { key: 'videos', label: 'Videos' },
              { key: 'notes', label: 'Notes' },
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

        <SearchField
          value={search}
          onChangeText={setSearch}
          placeholder={`Search ${section}...`}
          containerStyle={styles.searchField}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {SUBJECT_CATEGORIES.map(cat => (
            <CategoryChip
              key={cat}
              label={cat}
              selected={category === cat}
              onPress={() => setCategory(cat)}
              style={styles.chipSpacing}
            />
          ))}
        </ScrollView>
      </View>

      {/* Section Content */}
      {section === 'batches' ? (
        coursesQuery.isLoading ? (
          <View style={styles.listPad}>
            <Skeleton height={160} borderRadius={16} />
            <Skeleton height={160} borderRadius={16} />
          </View>
        ) : coursesQuery.isError ? (
          <View style={styles.listPad}>
            <ErrorState
              message={normalizeError(coursesQuery.error).message}
              onRetry={() => coursesQuery.refetch()}
            />
          </View>
        ) : (
          <FlatList
            data={coursesQuery.data?.items ?? []}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listPad}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <EmptyState
                title="No matching batches"
                description="Try clearing your search or switching subject filters."
                actionLabel="Clear filters"
                onActionPress={clearFilters}
              />
            }
            renderItem={({ item }) => (
              <CourseCard
                course={item}
                bookmarked={guestBookmarks.includes(item.id)}
                onToggleBookmark={() => toggleGuestBookmark(item.id)}
                onPress={() =>
                  navigation.navigate('CourseDetail', { courseId: item.id })
                }
              />
            )}
          />
        )
      ) : null}

      {section === 'videos' ? (
        videosQuery.isLoading ? (
          <View style={styles.listPad}>
            <Skeleton height={110} borderRadius={16} />
            <Skeleton height={110} borderRadius={16} />
          </View>
        ) : videosQuery.isError ? (
          <View style={styles.listPad}>
            <ErrorState
              message={normalizeError(videosQuery.error).message}
              onRetry={() => videosQuery.refetch()}
            />
          </View>
        ) : (
          <FlatList
            data={videosQuery.data ?? []}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listPad}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <EmptyState
                title="No lectures found"
                description="Try another topic keyword or select All subjects."
                actionLabel="Clear filters"
                onActionPress={clearFilters}
              />
            }
            renderItem={({ item }) => {
              const isPublic = item.accessPolicy === 'public';
              return (
                <Pressable
                  onPress={() => {
                    if (!isPublic) {
                      setGuestGateVisible(true);
                      return;
                    }
                    navigation.navigate('LessonPlayer', {
                      title: item.title,
                      subtitle: `${item.category} • ${item.topicTag}`,
                      durationLabel: item.durationLabel,
                      language: item.language,
                      summary: item.description,
                      keyPoints: item.keyTakeaways,
                      isPublic: true,
                    });
                  }}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.itemCard,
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
                      styles.videoIcon,
                      {
                        backgroundColor: isPublic
                          ? theme.colors.brandBlack
                          : theme.colors.surfaceElevated,
                      },
                    ]}
                  >
                    {isPublic ? (
                      <Play size={18} color={theme.colors.primary} />
                    ) : (
                      <Lock size={18} color={theme.colors.muted} />
                    )}
                  </View>
                  <View style={styles.itemBody}>
                    <AppText variant="cardTitle" numberOfLines={2}>
                      {item.title}
                    </AppText>
                    <AppText variant="caption" muted style={styles.itemMeta}>
                      {item.category} • {item.durationLabel} • {item.language}
                    </AppText>
                  </View>
                </Pressable>
              );
            }}
          />
        )
      ) : null}

      {section === 'notes' ? (
        notesQuery.isLoading ? (
          <View style={styles.listPad}>
            <Skeleton height={110} borderRadius={16} />
            <Skeleton height={110} borderRadius={16} />
          </View>
        ) : notesQuery.isError ? (
          <View style={styles.listPad}>
            <ErrorState
              message={normalizeError(notesQuery.error).message}
              onRetry={() => notesQuery.refetch()}
            />
          </View>
        ) : (
          <FlatList
            data={notesQuery.data ?? []}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listPad}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <EmptyState
                title="No notes available"
                description="Try clearing filters to browse all public study notes."
                actionLabel="Clear filters"
                onActionPress={clearFilters}
              />
            }
            renderItem={({ item }) => {
              const isPublic = item.accessPolicy === 'public';
              return (
                <Pressable
                  onPress={() => {
                    if (!isPublic) {
                      setGuestGateVisible(true);
                      return;
                    }
                    setSelectedNote(item);
                  }}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.itemCard,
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
                      styles.videoIcon,
                      { backgroundColor: theme.colors.primarySoft },
                    ]}
                  >
                    {isPublic ? (
                      <FileText size={18} color={theme.colors.primaryDeep} />
                    ) : (
                      <Lock size={18} color={theme.colors.muted} />
                    )}
                  </View>
                  <View style={styles.itemBody}>
                    <AppText variant="cardTitle" numberOfLines={2}>
                      {item.title}
                    </AppText>
                    <AppText variant="caption" muted style={styles.itemMeta}>
                      {item.resourceType} • {item.fileSizeLabel} •{' '}
                      {item.classOrExam}
                    </AppText>
                  </View>
                </Pressable>
              );
            }}
          />
        )
      ) : null}

      {/* Note Preview Bottom Sheet */}
      <BottomSheet
        visible={selectedNote !== null}
        onClose={() => setSelectedNote(null)}
        title={selectedNote?.title}
      >
        {selectedNote ? (
          <View style={styles.sheetGap}>
            <AppText variant="caption" color={theme.colors.primaryDeep}>
              {selectedNote.resourceType} • {selectedNote.subject} •{' '}
              {selectedNote.fileSizeLabel}
            </AppText>
            <View
              style={[
                styles.noteExcerptBox,
                {
                  backgroundColor: theme.colors.surfaceElevated,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radius.md,
                },
              ]}
            >
              <AppText variant="body">{selectedNote.previewExcerpt}</AppText>
            </View>
            <AppButton
              label="Close Preview"
              onPress={() => setSelectedNote(null)}
              variant="primary"
              fullWidth
            />
          </View>
        ) : null}
      </BottomSheet>

      {/* Guest Gate Bottom Sheet */}
      <BottomSheet
        visible={guestGateVisible}
        onClose={() => setGuestGateVisible(false)}
        title="Enrolled Batch Resource"
      >
        <View style={styles.sheetGap}>
          <View
            style={[
              styles.gateInfo,
              {
                backgroundColor: theme.colors.primarySoft,
                borderRadius: theme.radius.md,
              },
            ]}
          >
            <Sparkles size={18} color={theme.colors.primaryDeep} />
            <AppText variant="bodySmall" style={styles.gateInfoText}>
              This item belongs to an enrolled batch. Guest mode lets you
              explore all public previews; sign in will unlock enrolled content
              once Supabase is connected.
            </AppText>
          </View>
          <AppButton
            label="Got it"
            onPress={() => setGuestGateVisible(false)}
            variant="primary"
            fullWidth
          />
        </View>
      </BottomSheet>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  topArea: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  screenTitle: {
    marginBottom: 12,
  },
  segmentWrap: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 4,
    marginBottom: 12,
  },
  segmentBtn: {
    flex: 1,
    minHeight: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchField: {
    marginBottom: 12,
  },
  chipsRow: {
    paddingBottom: 10,
  },
  chipSpacing: {
    marginRight: 8,
  },
  listPad: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 28,
    gap: 10,
  },
  itemCard: {
    borderWidth: 1,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  videoIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemBody: {
    flex: 1,
  },
  itemMeta: {
    marginTop: 4,
  },
  sheetGap: {
    gap: 14,
  },
  noteExcerptBox: {
    borderWidth: 1,
    padding: 14,
  },
  gateInfo: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  gateInfoText: {
    flex: 1,
    marginLeft: 10,
  },
});
