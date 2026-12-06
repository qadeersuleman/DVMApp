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
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Check, ChevronLeft } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'QuizResult'>;

const REVIEW_ROWS = [
  { id: 'r1', label: 'Q3. Discriminant of 2x²+3x−5', correct: false },
  { id: 'r2', label: 'Q7. Roots of x²−5x+6', correct: true },
  { id: 'r3', label: 'Q11. Sum of roots formula', correct: false },
  { id: 'r4', label: 'Q14. Standard form of quadratic', correct: true },
];

export function QuizResultScreen({ navigation, route }: Props) {
  const score = route.params?.score ?? 17;
  const totalQuestions = route.params?.totalQuestions ?? 20;
  const wrongCount = route.params?.wrongCount ?? 3;
  const timeTaken = route.params?.timeTaken ?? '18:42';
  const pct = Math.round((score / totalQuestions) * 100);

  const size = 168;
  const strokeWidth = 14;
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference * (1 - pct / 100);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Result" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.ringWrap}>
          <Svg width={size} height={size}>
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke="#EAEAEA"
              strokeWidth={strokeWidth}
              fill="none"
            />
            <Circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              stroke="#F2C52E"
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference}`}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              rotation="-90"
              origin={`${size / 2}, ${size / 2}`}
              fill="none"
            />
          </Svg>
          <View style={styles.ringCenter}>
            <AppText variant="display" color="#181818" style={styles.scoreText}>
              {score}/{totalQuestions}
            </AppText>
            <AppText variant="caption" color="#737373">
              {pct}% score
            </AppText>
          </View>
        </View>

        <AppText variant="screenTitle" color="#181818" align="center" style={styles.headline}>
          Great work, Ayesha!
        </AppText>
        <AppText variant="bodySmall" color="#737373" align="center" style={styles.sub}>
          You are in the top 10% of your class.
        </AppText>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {score}
            </AppText>
            <AppText variant="caption" color="#737373">
              Correct
            </AppText>
          </View>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {wrongCount}
            </AppText>
            <AppText variant="caption" color="#737373">
              Wrong
            </AppText>
          </View>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {timeTaken}
            </AppText>
            <AppText variant="caption" color="#737373">
              Time
            </AppText>
          </View>
        </View>

        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Review answers
        </AppText>

        <View style={styles.reviewCard}>
          {REVIEW_ROWS.map((row, idx) => (
            <View
              key={row.id}
              style={[
                styles.reviewRow,
                idx < REVIEW_ROWS.length - 1 && styles.reviewDivider,
              ]}
            >
              <View
                style={[
                  styles.statusCircle,
                  row.correct ? styles.correctBg : styles.wrongBg,
                ]}
              >
                {row.correct ? (
                  <Check size={15} color="#16865B" strokeWidth={2.5} />
                ) : (
                  <ChevronLeft size={15} color="#181818" strokeWidth={2.5} />
                )}
              </View>
              <AppText variant="bodySmall" color="#181818" style={styles.reviewText}>
                {row.label}
              </AppText>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() =>
            navigation.replace('QuizRunner', { quizId: route.params?.quizId || 'q1' })
          }
          style={styles.retryBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Retry
          </AppText>
        </Pressable>
        <Pressable
          onPress={() =>
            navigation.navigate('MainTabs', { screen: 'PracticeTab' })
          }
          style={styles.backQuizzesBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Back to quizzes
          </AppText>
        </Pressable>
      </View>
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
    paddingBottom: 24,
  },
  ringWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    marginBottom: 18,
  },
  ringCenter: {
    position: 'absolute',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 34,
    lineHeight: 40,
  },
  headline: {
    fontSize: 22,
    marginBottom: 4,
  },
  sub: {
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  reviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  reviewDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  statusCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  correctBg: {
    backgroundColor: '#E6F5EE',
  },
  wrongBg: {
    backgroundColor: '#FCEAEA',
  },
  reviewText: {
    flex: 1,
    fontFamily: 'Manrope-SemiBold',
  },
  footer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  retryBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backQuizzesBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bold: {
    fontFamily: 'Manrope-Bold',
  },
});
