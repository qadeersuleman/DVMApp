import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckCircle2 } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { UI_QUIZZES } from '../../../data/mock/uiScreensData';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'PracticeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function PracticeScreen({ navigation }: Props) {
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming');
  const filtered = UI_QUIZZES.filter(q => q.status === tab);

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
              Quizzes
            </AppText>

            <View style={styles.tabsRow}>
              <Pressable
                onPress={() => setTab('upcoming')}
                style={[
                  styles.tabPill,
                  tab === 'upcoming' && styles.tabPillActive,
                ]}
              >
                <AppText
                  variant="bodySmall"
                  color={tab === 'upcoming' ? '#FFFFFF' : '#181818'}
                  style={styles.tabText}
                >
                  Upcoming
                </AppText>
              </Pressable>
              <Pressable
                onPress={() => setTab('completed')}
                style={[
                  styles.tabPill,
                  tab === 'completed' && styles.tabPillActive,
                ]}
              >
                <AppText
                  variant="bodySmall"
                  color={tab === 'completed' ? '#FFFFFF' : '#181818'}
                  style={styles.tabText}
                >
                  Completed
                </AppText>
              </Pressable>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              tab === 'completed'
                ? navigation.navigate('QuizResult', {
                    quizId: item.id,
                    quizTitle: item.title,
                    score: item.score || 17,
                    totalQuestions: item.questionsCount,
                    wrongCount: item.questionsCount - (item.score || 17),
                    timeTaken: item.timeTaken || '18:42',
                  })
                : navigation.navigate('QuizRunner', { quizId: item.id })
            }
            style={styles.card}
          >
            <View style={styles.iconBox}>
              <CheckCircle2 size={24} color="#181818" strokeWidth={2} />
            </View>
            <View style={styles.body}>
              <AppText variant="cardTitle" color="#181818">
                {item.title}
              </AppText>
              <AppText variant="caption" color="#737373" style={styles.meta}>
                {item.questionsCount} questions · {item.durationMinutes} min
              </AppText>
            </View>
            <View style={styles.badge}>
              <AppText variant="caption" color="#181818" style={styles.badgeText}>
                {item.scheduleBadge}
              </AppText>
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
    marginBottom: 16,
  },
  tabsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  tabPill: {
    paddingHorizontal: 22,
    height: 38,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: '#181818',
    borderColor: '#181818',
  },
  tabText: {
    fontFamily: 'Manrope-SemiBold',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    gap: 14,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
  },
  meta: {
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#FDF4D0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  badgeText: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 12,
  },
});
