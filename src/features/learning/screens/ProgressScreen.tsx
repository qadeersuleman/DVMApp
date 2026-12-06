import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Award, CheckCircle2, Clock, Flame } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { UI_COURSES } from '../../../data/mock/uiScreensData';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'ProgressTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

const WEEKLY_HOURS = [
  { day: 'Mon', height: 42, active: false },
  { day: 'Tue', height: 68, active: false },
  { day: 'Wed', height: 52, active: false },
  { day: 'Thu', height: 92, active: true },
  { day: 'Fri', height: 34, active: false },
  { day: 'Sat', height: 62, active: false },
  { day: 'Sun', height: 26, active: false },
];

export function ProgressScreen({ navigation }: Props) {
  const ringSize = 92;
  const strokeWidth = 10;
  const r = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - 0.68);

  const progressCourses = UI_COURSES.slice(0, 3);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <AppText variant="screenTitle" color="#181818" style={styles.title}>
          My progress
        </AppText>

        {/* Dark Overall Completion Card */}
        <View style={styles.heroCard}>
          <View>
            <AppText variant="bodySmall" color="#B5B5B5">
              Overall completion
            </AppText>
            <AppText variant="display" color="#F2C52E" style={styles.heroPct}>
              68%
            </AppText>
            <AppText variant="bodySmall" color="#B5B5B5">
              3 courses in progress
            </AppText>
          </View>

          <View style={styles.ringWrap}>
            <Svg width={ringSize} height={ringSize}>
              <Circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={r}
                stroke="#3A3A3E"
                strokeWidth={strokeWidth}
                fill="none"
              />
              <Circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={r}
                stroke="#F2C52E"
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                rotation="-90"
                origin={`${ringSize / 2}, ${ringSize / 2}`}
                fill="none"
              />
            </Svg>
            <View style={styles.ringCenter}>
              <Award size={22} color="#F2C52E" />
            </View>
          </View>
        </View>

        {/* 3 Mini Stat Cards */}
        <View style={styles.statsRow}>
          <Pressable
            onPress={() => navigation.navigate('StreakAttendance')}
            style={styles.statCard}
          >
            <View style={styles.statIconBox}>
              <Flame size={18} color="#181818" />
            </View>
            <AppText variant="sectionTitle" color="#181818">
              12
            </AppText>
            <AppText variant="caption" color="#737373">
              Day streak
            </AppText>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('StreakAttendance')}
            style={styles.statCard}
          >
            <View style={styles.statIconBox}>
              <Clock size={18} color="#181818" />
            </View>
            <AppText variant="sectionTitle" color="#181818">
              46h
            </AppText>
            <AppText variant="caption" color="#737373">
              Study time
            </AppText>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('Certificates')}
            style={styles.statCard}
          >
            <View style={styles.statIconBox}>
              <CheckCircle2 size={18} color="#181818" />
            </View>
            <AppText variant="sectionTitle" color="#181818">
              82%
            </AppText>
            <AppText variant="caption" color="#737373">
              Avg score
            </AppText>
          </Pressable>
        </View>

        {/* Weekly Study Hours */}
        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Weekly study hours
        </AppText>
        <View style={styles.chartCard}>
          {WEEKLY_HOURS.map(item => (
            <View key={item.day} style={styles.barCol}>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.bar,
                    {
                      height: item.height,
                      backgroundColor: item.active ? '#F2C52E' : '#EAECEF',
                    },
                  ]}
                />
              </View>
              <AppText variant="caption" color="#737373">
                {item.day}
              </AppText>
            </View>
          ))}
        </View>

        {/* Course Progress */}
        <View style={styles.sectionHeader}>
          <AppText variant="sectionTitle" color="#181818">
            Course progress
          </AppText>
          <Pressable
            onPress={() => navigation.navigate('Certificates')}
            hitSlop={8}
          >
            <AppText variant="bodySmall" color="#9A7400" style={styles.seeAll}>
              See all
            </AppText>
          </Pressable>
        </View>

        {progressCourses.map(course => (
          <Pressable
            key={course.id}
            onPress={() =>
              navigation.navigate('CourseProgress', { courseId: course.id })
            }
            style={styles.courseCard}
          >
            <View style={styles.courseHeader}>
              <AppText variant="cardTitle" color="#181818">
                {course.title}
              </AppText>
              <AppText variant="cardTitle" color="#181818">
                {course.progressPercent ?? 50}%
              </AppText>
            </View>
            <View style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${course.progressPercent ?? 50}%` },
                ]}
              />
            </View>
          </Pressable>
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
    paddingTop: 12,
    paddingBottom: 28,
  },
  title: {
    fontSize: 26,
    marginBottom: 16,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#181818',
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },
  heroPct: {
    fontSize: 38,
    lineHeight: 44,
    marginVertical: 4,
  },
  ringWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringCenter: {
    position: 'absolute',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  statIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FDF4D0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  chartCard: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 22,
  },
  barCol: {
    alignItems: 'center',
    gap: 8,
  },
  barTrack: {
    height: 96,
    justifyContent: 'flex-end',
  },
  bar: {
    width: 24,
    borderRadius: 8,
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
  courseCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 12,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EFEFEF',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#F2C52E',
    borderRadius: 4,
  },
});
