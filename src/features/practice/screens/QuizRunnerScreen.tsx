import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Clock } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { getQuizById } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'QuizRunner'>;

const SAMPLE_QUESTIONS = [
  {
    id: 'q-1',
    prompt: 'What are the roots of x² − 5x + 6 = 0?',
    options: ['x = 1, 6', 'x = 2, 3', 'x = −2, −3', 'x = 5, 1'],
    correctIdx: 1,
  },
  {
    id: 'q-2',
    prompt: 'What is the discriminant of 2x² + 3x − 5 = 0?',
    options: ['49', '31', '−31', '25'],
    correctIdx: 0,
  },
  {
    id: 'q-3',
    prompt: 'What is the sum of roots of ax² + bx + c = 0?',
    options: ['c / a', '−c / a', '−b / a', 'b / a'],
    correctIdx: 2,
  },
];

export function QuizRunnerScreen({ navigation, route }: Props) {
  const quiz = getQuizById(route.params?.quizId);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number>(1);

  const currentQuestion = SAMPLE_QUESTIONS[questionIndex % SAMPLE_QUESTIONS.length]!;
  const displayNumber = questionIndex === 0 ? 7 : questionIndex + 7;
  const totalQuestions = quiz.questionsCount || 20;
  const percent = Math.min(100, Math.round((displayNumber / totalQuestions) * 100));

  const handleNext = () => {
    if (questionIndex < SAMPLE_QUESTIONS.length - 1) {
      setQuestionIndex(prev => prev + 1);
    } else {
      navigation.replace('QuizResult', {
        quizId: quiz.id,
        quizTitle: quiz.title,
        score: 17,
        totalQuestions,
        wrongCount: 3,
        timeTaken: '18:42',
      });
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title={quiz.title}
        onBack={() => navigation.goBack()}
        rightElement={
          <View style={styles.timerPill}>
            <Clock size={14} color="#181818" />
            <AppText variant="caption" color="#181818" style={styles.bold}>
              24:18
            </AppText>
          </View>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.progressMeta}>
          <AppText variant="bodySmall" color="#737373">
            Question {displayNumber} of {totalQuestions}
          </AppText>
          <AppText variant="bodySmall" color="#737373">
            {percent}%
          </AppText>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${percent}%` }]} />
        </View>

        <View style={styles.questionCard}>
          <AppText variant="sectionTitle" color="#181818" style={styles.prompt}>
            {currentQuestion.prompt}
          </AppText>
        </View>

        <View style={styles.optionsList}>
          {currentQuestion.options.map((opt, idx) => {
            const active = selectedOption === idx;
            const letter = String.fromCharCode(65 + idx);
            return (
              <Pressable
                key={letter}
                onPress={() => setSelectedOption(idx)}
                style={[styles.optionCard, active && styles.optionCardActive]}
              >
                <View
                  style={[
                    styles.optionBadge,
                    active && styles.optionBadgeActive,
                  ]}
                >
                  <AppText
                    variant="bodySmall"
                    color={active ? '#181818' : '#737373'}
                    style={styles.bold}
                  >
                    {letter}
                  </AppText>
                </View>
                <AppText
                  variant="bodyMedium"
                  color={active ? '#181818' : '#737373'}
                  style={active ? styles.bold : undefined}
                >
                  {opt}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => setQuestionIndex(prev => Math.max(0, prev - 1))}
          style={styles.prevBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Previous
          </AppText>
        </Pressable>
        <Pressable onPress={handleNext} style={styles.nextBtn}>
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            {questionIndex === SAMPLE_QUESTIONS.length - 1 ? 'Submit' : 'Next'}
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
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDF4D0',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 7,
    gap: 6,
  },
  bold: {
    fontFamily: 'Manrope-Bold',
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  progressMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EAEAEA',
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#F2C52E',
    borderRadius: 3,
  },
  questionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 18,
  },
  prompt: {
    fontSize: 19,
    lineHeight: 27,
  },
  optionsList: {
    gap: 12,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    gap: 14,
  },
  optionCardActive: {
    backgroundColor: '#FDF4D0',
    borderColor: '#F2C52E',
    borderWidth: 1.5,
  },
  optionBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EAEAEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionBadgeActive: {
    backgroundColor: '#F2C52E',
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
  prevBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
