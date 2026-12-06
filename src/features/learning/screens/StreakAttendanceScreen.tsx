import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Flame } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'StreakAttendance'>;

const WEEK_DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const ACTIVE_DAYS = new Set([1, 2, 3, 4, 6, 7]);
const CALENDAR_CELLS = Array.from({ length: 35 }, (_, i) => (i < 31 ? i + 1 : null));

const ATTENDANCE = [
  { subject: 'Mathematics', pct: 92 },
  { subject: 'Physics', pct: 85 },
  { subject: 'English', pct: 96 },
];

export function StreakAttendanceScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Streak and attendance"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Gold Streak Card */}
        <View style={styles.streakCard}>
          <View>
            <AppText variant="display" color="#181818" style={styles.streakNum}>
              12
            </AppText>
            <AppText variant="cardTitle" color="#181818" style={styles.streakLabel}>
              day learning streak
            </AppText>
            <AppText variant="caption" color="#333333">
              Best streak: 21 days
            </AppText>
          </View>
          <Flame size={54} color="#181818" fill="#181818" />
        </View>

        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          December 2026
        </AppText>

        <View style={styles.calendarCard}>
          <View style={styles.weekHeader}>
            {WEEK_DAYS.map((d, i) => (
              <AppText key={i} variant="caption" color="#737373" style={styles.weekDay}>
                {d}
              </AppText>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {CALENDAR_CELLS.map((day, idx) => {
              const isActive = day !== null && ACTIVE_DAYS.has(day);
              return (
                <View key={idx} style={styles.dayCell}>
                  <View
                    style={[
                      styles.dayCircle,
                      isActive && styles.dayCircleActive,
                    ]}
                  >
                    {day !== null ? (
                      <AppText
                        variant="bodySmall"
                        color="#181818"
                        style={styles.dayText}
                      >
                        {day}
                      </AppText>
                    ) : null}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Attendance
        </AppText>

        <View style={styles.attendanceCard}>
          {ATTENDANCE.map((item, idx) => (
            <View
              key={item.subject}
              style={[
                styles.attRow,
                idx < ATTENDANCE.length - 1 && styles.attDivider,
              ]}
            >
              <AppText variant="cardTitle" color="#181818" style={styles.attSubject}>
                {item.subject}
              </AppText>
              <View style={styles.attTrack}>
                <View style={[styles.attFill, { width: `${item.pct}%` }]} />
              </View>
              <AppText variant="cardTitle" color="#181818" style={styles.attPct}>
                {item.pct}%
              </AppText>
            </View>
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
    paddingBottom: 28,
  },
  streakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F2C52E',
    borderRadius: 22,
    padding: 20,
    marginBottom: 22,
  },
  streakNum: {
    fontSize: 40,
    lineHeight: 44,
  },
  streakLabel: {
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 22,
  },
  weekHeader: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  weekDay: {
    flex: 1,
    textAlign: 'center',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.2857%',
    alignItems: 'center',
    marginBottom: 10,
  },
  dayCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2F2F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayCircleActive: {
    backgroundColor: '#F2C52E',
  },
  dayText: {
    fontFamily: 'Manrope-SemiBold',
  },
  attendanceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  attRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  attDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  attSubject: {
    width: 112,
    fontSize: 14,
  },
  attTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EFEFEF',
    overflow: 'hidden',
  },
  attFill: {
    height: '100%',
    backgroundColor: '#F2C52E',
    borderRadius: 4,
  },
  attPct: {
    width: 44,
    textAlign: 'right',
    fontSize: 14,
  },
});
