import React, { useState } from 'react';
import {
  Image,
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
import { Bell, CheckCircle2, ChevronRight, Search, Star } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { CourseThumbnail } from '../../../components/ui/CourseThumbnail';
import {
  HERO_COURSE_IMAGE_URL,
  UI_COURSES,
  UI_FACULTY,
  UI_QUIZZES,
  UI_USER,
} from '../../../data/mock/uiScreensData';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'HomeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

const HOME_CATEGORIES = ['All', 'STS', 'Matric', 'FSc', 'English'];

export function HomeScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const popularCourses =
    selectedCategory === 'All'
      ? UI_COURSES
      : UI_COURSES.filter(c => c.category === selectedCategory);

  const upcomingQuizzes = UI_QUIZZES.filter(q => q.status === 'upcoming').slice(0, 3);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Top Greeting Row */}
        <View style={styles.topRow}>
          <Pressable
            onPress={() => navigation.navigate('ProfileTab')}
            style={styles.userRow}
          >
            <View style={styles.avatar}>
              <AppText variant="cardTitle" color="#181818" style={styles.avatarText}>
                {UI_USER.initials}
              </AppText>
            </View>
            <View>
              <AppText variant="caption" color="#737373">
                Good morning
              </AppText>
              <AppText variant="sectionTitle" color="#181818" style={styles.userName}>
                {UI_USER.name}
              </AppText>
            </View>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('Notifications')}
            style={styles.bellBtn}
            accessibilityLabel="Notifications"
          >
            <Bell size={20} color="#181818" strokeWidth={2} />
          </Pressable>
        </View>

        {/* Search Input */}
        <View style={styles.searchBox}>
          <Search size={18} color="#8E8E8E" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={() =>
              navigation.navigate('LearnTab', { categoryFilter: selectedCategory })
            }
            placeholder="Search courses, teachers, notes"
            placeholderTextColor="#8E8E8E"
            style={styles.searchInput}
          />
        </View>

        {/* Continue Learning Hero Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroDecorCircle}>
            <Image
              source={{ uri: HERO_COURSE_IMAGE_URL }}
              style={styles.heroDecorImage}
              resizeMode="cover"
            />
          </View>
          <View style={styles.heroBadge}>
            <AppText variant="caption" color="#181818" style={styles.heroBadgeText}>
              Continue learning
            </AppText>
          </View>
          <AppText variant="sectionTitle" color="#FFFFFF" style={styles.heroTitle}>
            STS / IBA Sukkur & JST Batch
          </AppText>
          <AppText variant="bodySmall" color="#B5B5B5" style={styles.heroSub}>
            Lecture 03: Teaching Methodology
          </AppText>

          <View style={styles.heroTrack}>
            <View style={styles.heroFill} />
          </View>

          <Pressable
            onPress={() =>
              navigation.navigate('LessonPlayer', {
                courseId: 'sts-jst-prep',
                title: 'Lecture #03 - Teaching Methodology',
                subtitle: 'Sir Dilshad Murtaza · Pedagogy',
                durationLabel: '24:05',
              })
            }
            style={({ pressed }) => [
              styles.resumeBtn,
              pressed && { opacity: 0.9 },
            ]}
          >
            <AppText variant="bodyMedium" color="#181818" style={styles.resumeText}>
              Resume
            </AppText>
          </Pressable>
        </View>

        {/* Categories */}
        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Categories
        </AppText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.catRow}
        >
          {HOME_CATEGORIES.map(cat => {
            const active = selectedCategory === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[
                  styles.catPill,
                  active && styles.catPillActive,
                ]}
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

        {/* Popular Courses */}
        <View style={styles.sectionHeader}>
          <AppText variant="sectionTitle" color="#181818">
            Popular courses
          </AppText>
          <Pressable onPress={() => navigation.navigate('LearnTab')} hitSlop={8}>
            <AppText variant="bodySmall" color="#9A7400" style={styles.seeAll}>
              See all
            </AppText>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.coursesRow}
        >
          {popularCourses.map(course => (
            <Pressable
              key={course.id}
              onPress={() =>
                navigation.navigate('CourseDetail', { courseId: course.id })
              }
              style={styles.courseCard}
            >
              <CourseThumbnail
                letter={course.letter}
                color={course.thumbColor}
                textColor={course.thumbTextColor}
                imageUrl={course.imageUrl}
                size={196}
                height={112}
                borderRadius={14}
                style={styles.courseThumb}
              />
              <AppText
                variant="cardTitle"
                color="#181818"
                numberOfLines={1}
                style={styles.courseTitle}
              >
                {course.title}
              </AppText>
              <AppText variant="caption" color="#737373" style={styles.courseTeacher}>
                {course.teacherName}
              </AppText>
              <View style={styles.courseFooter}>
                <AppText variant="cardTitle" color="#181818">
                  {course.priceLabel}
                </AppText>
                <View style={styles.ratingRow}>
                  <Star size={13} color="#F2C52E" fill="#F2C52E" />
                  <AppText variant="caption" color="#737373" style={styles.ratingText}>
                    {course.rating.toFixed(1)}
                  </AppText>
                </View>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        {/* Top Faculty */}
        <View style={styles.sectionHeader}>
          <AppText variant="sectionTitle" color="#181818">
            Top faculty
          </AppText>
          <Pressable onPress={() => navigation.navigate('FacultyList')} hitSlop={8}>
            <AppText variant="bodySmall" color="#9A7400" style={styles.seeAll}>
              See all
            </AppText>
          </Pressable>
        </View>

        <View style={styles.facultyRow}>
          {UI_FACULTY.slice(0, 4).map(teacher => (
            <Pressable
              key={teacher.id}
              onPress={() =>
                navigation.navigate('FacultyProfile', { facultyId: teacher.id })
              }
              style={styles.facultyItem}
            >
              <View style={styles.facultyCircle}>
                {teacher.localPhoto ? (
                  <Image
                    source={teacher.localPhoto}
                    style={styles.facultyPhoto}
                    resizeMode="cover"
                  />
                ) : (
                  <AppText variant="sectionTitle" color="#181818">
                    {teacher.initials}
                  </AppText>
                )}
              </View>
              <AppText
                variant="caption"
                color="#181818"
                align="center"
                numberOfLines={2}
                style={styles.facultyName}
              >
                {teacher.name}
              </AppText>
            </Pressable>
          ))}
        </View>

        {/* Upcoming Quizzes */}
        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Upcoming quizzes
        </AppText>

        <View style={styles.quizContainer}>
          {upcomingQuizzes.map((quiz, idx) => (
            <Pressable
              key={quiz.id}
              onPress={() => navigation.navigate('QuizRunner', { quizId: quiz.id })}
              style={[
                styles.quizRow,
                idx < upcomingQuizzes.length - 1 && styles.quizDivider,
              ]}
            >
              <View style={styles.quizIconBox}>
                <CheckCircle2 size={20} color="#181818" strokeWidth={2} />
              </View>
              <View style={styles.quizBody}>
                <AppText variant="cardTitle" color="#181818">
                  {quiz.title}
                </AppText>
                <AppText variant="caption" color="#737373">
                  {idx === 0
                    ? 'Tomorrow, 4:00 PM'
                    : idx === 1
                    ? 'Fri, 6:00 PM'
                    : 'Sun, 5:00 PM'}
                </AppText>
              </View>
              <ChevronRight size={18} color="#737373" />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Manrope-Bold',
  },
  userName: {
    fontSize: 18,
    lineHeight: 22,
  },
  bellBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    height: 48,
    paddingHorizontal: 14,
    marginBottom: 18,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
    color: '#181818',
    paddingVertical: 0,
  },
  heroCard: {
    backgroundColor: '#1C1C21',
    borderRadius: 22,
    padding: 20,
    overflow: 'hidden',
    marginBottom: 22,
  },
  heroDecorCircle: {
    position: 'absolute',
    width: 156,
    height: 156,
    borderRadius: 78,
    backgroundColor: '#F2C52E',
    right: -34,
    top: -26,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#F2C52E',
  },
  heroDecorImage: {
    width: '100%',
    height: '100%',
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FDF4D0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 12,
  },
  heroBadgeText: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 12,
  },
  heroTitle: {
    fontSize: 21,
    lineHeight: 26,
    marginBottom: 4,
  },
  heroSub: {
    marginBottom: 16,
  },
  heroTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#3A3A40',
    marginBottom: 18,
    overflow: 'hidden',
  },
  heroFill: {
    width: '58%',
    height: '100%',
    backgroundColor: '#F2C52E',
    borderRadius: 3,
  },
  resumeBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#F2C52E',
    borderRadius: 14,
    paddingHorizontal: 30,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumeText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  catRow: {
    gap: 10,
    paddingBottom: 20,
  },
  catPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    paddingHorizontal: 18,
    height: 38,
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  seeAll: {
    fontFamily: 'Manrope-SemiBold',
  },
  coursesRow: {
    gap: 14,
    paddingBottom: 22,
  },
  courseCard: {
    width: 220,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  courseThumb: {
    marginBottom: 10,
  },
  courseTitle: {
    fontSize: 15,
    marginBottom: 2,
  },
  courseTeacher: {
    marginBottom: 10,
  },
  courseFooter: {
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
  facultyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  facultyItem: {
    width: '23%',
    alignItems: 'center',
  },
  facultyCircle: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    overflow: 'hidden',
  },
  facultyPhoto: {
    width: '100%',
    height: '100%',
  },
  facultyName: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: 'Manrope-Medium',
  },
  quizContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  quizRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  quizDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  quizIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FDF4D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quizBody: {
    flex: 1,
  },
});
