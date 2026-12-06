import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Search, SlidersHorizontal, Star } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { CourseThumbnail } from '../../../components/ui/CourseThumbnail';
import { UI_COURSES } from '../../../data/mock/uiScreensData';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'LearnTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

const FILTER_CATEGORIES = ['All', 'STS', 'Matric', 'FSc', 'English'];

export function LearnScreen({ navigation, route }: Props) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(
    route.params?.categoryFilter || 'All',
  );

  const filtered = UI_COURSES.filter(course => {
    const matchesCat =
      selectedCategory === 'All' || course.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      course.title.toLowerCase().includes(q) ||
      course.teacherName.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const countText =
    selectedCategory === 'All' && !search.trim()
      ? '24 courses found'
      : `${filtered.length} courses found`;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <AppText variant="screenTitle" color="#181818" style={styles.title}>
              All courses
            </AppText>

            <View style={styles.searchRow}>
              <View style={styles.searchBox}>
                <Search size={18} color="#8E8E8E" />
                <TextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Search"
                  placeholderTextColor="#8E8E8E"
                  style={styles.searchInput}
                />
              </View>
              <Pressable
                onPress={() => navigation.navigate('NotesLibrary')}
                style={styles.filterBtn}
                accessibilityLabel="Open notes library"
              >
                <SlidersHorizontal size={20} color="#FFFFFF" />
              </Pressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.catRow}
            >
              {FILTER_CATEGORIES.map(cat => {
                const active = selectedCategory === cat;
                return (
                  <Pressable
                    key={cat}
                    onPress={() => setSelectedCategory(cat)}
                    style={[styles.catPill, active && styles.catPillActive]}
                  >
                    <AppText
                      variant="bodySmall"
                      color={active ? '#FFFFFF' : '#181818'}
                      style={styles.catText}
                    >
                      {cat}
                    </AppText>
                  </Pressable>
                );
              })}
            </ScrollView>

            <AppText variant="caption" color="#737373" style={styles.countText}>
              {countText}
            </AppText>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate('CourseDetail', { courseId: item.id })
            }
            style={styles.card}
          >
            <CourseThumbnail
              letter={item.letter}
              color={item.thumbColor}
              textColor={item.thumbTextColor}
              imageUrl={item.imageUrl}
              size={92}
              borderRadius={16}
            />
            <View style={styles.cardBody}>
              <View style={styles.badge}>
                <AppText variant="caption" color="#181818" style={styles.badgeText}>
                  Video + Notes
                </AppText>
              </View>
              <AppText variant="cardTitle" color="#181818" numberOfLines={1}>
                {item.title}
              </AppText>
              <AppText variant="caption" color="#737373" style={styles.teacher}>
                {item.teacherName}
              </AppText>
              <View style={styles.cardFooter}>
                <AppText variant="cardTitle" color="#181818">
                  {item.priceLabel}
                </AppText>
                <View style={styles.ratingRow}>
                  <Star size={13} color="#F2C52E" fill="#F2C52E" />
                  <AppText variant="caption" color="#737373" style={styles.ratingText}>
                    {item.rating.toFixed(1)}
                  </AppText>
                </View>
              </View>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  title: {
    fontSize: 26,
    marginBottom: 14,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    height: 48,
    paddingHorizontal: 14,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
    color: '#181818',
    paddingVertical: 0,
  },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#181818',
    alignItems: 'center',
    justifyContent: 'center',
  },
  catRow: {
    gap: 10,
    paddingBottom: 14,
  },
  catPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    paddingHorizontal: 18,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catPillActive: {
    backgroundColor: '#181818',
    borderColor: '#181818',
  },
  catText: {
    fontFamily: 'Manrope-SemiBold',
  },
  countText: {
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    gap: 14,
    alignItems: 'center',
  },
  cardBody: {
    flex: 1,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FDF4D0',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 6,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: 'Manrope-SemiBold',
  },
  teacher: {
    marginTop: 2,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontFamily: 'Manrope-SemiBold',
  },
});
