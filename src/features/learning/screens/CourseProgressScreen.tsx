import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppText } from '../../../components/ui/AppText';
import { CourseThumbnail } from '../../../components/ui/CourseThumbnail';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { getCourseById } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseProgress'>;

const CHAPTERS_PROGRESS = [
  { id: '1', title: '1. Real numbers', badge: 'Done', pct: 100 },
  { id: '2', title: '2. Sets and functions', badge: 'Done', pct: 100 },
  { id: '3', title: '3. Algebra basics', badge: 'Done', pct: 100 },
  { id: '4', title: '4. Quadratic equations', badge: '70%', pct: 70 },
  { id: '5', title: '5. Matrices', badge: '20%', pct: 20 },
  { id: '6', title: '6. Geometry', badge: 'Locked', pct: 0 },
];

export function CourseProgressScreen({ navigation, route }: Props) {
  const course = getCourseById(route.params?.courseId);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title={course.title} onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.summaryCard}>
          <CourseThumbnail
            letter={course.letter}
            color={course.thumbColor}
            textColor={course.thumbTextColor}
            imageUrl={course.imageUrl}
            size={76}
            borderRadius={16}
          />
          <View style={styles.summaryBody}>
            <AppText variant="sectionTitle" color="#181818">
              {course.progressPercent ?? 62}% complete
            </AppText>
            <AppText variant="caption" color="#737373" style={styles.lectures}>
              {course.completedLectures ?? 30} of {course.lecturesCount} lectures
            </AppText>
            <View style={styles.track}>
              <View
                style={[
                  styles.fill,
                  { width: `${course.progressPercent ?? 62}%` },
                ]}
              />
            </View>
          </View>
        </View>

        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Chapters
        </AppText>

        {CHAPTERS_PROGRESS.map(chap => (
          <View key={chap.id} style={styles.chapCard}>
            <View style={styles.chapRow}>
              <AppText variant="cardTitle" color="#181818">
                {chap.title}
              </AppText>
              <View style={styles.badge}>
                <AppText variant="caption" color="#181818" style={styles.badgeText}>
                  {chap.badge}
                </AppText>
              </View>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${chap.pct}%` }]} />
            </View>
          </View>
        ))}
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
    paddingBottom: 28,
  },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    gap: 14,
    marginBottom: 22,
  },
  summaryBody: {
    flex: 1,
  },
  lectures: {
    marginTop: 2,
    marginBottom: 10,
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EFEFEF',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#F2C52E',
    borderRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  chapCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 12,
  },
  chapRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  badge: {
    backgroundColor: '#FDF4D0',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 12,
  },
});
