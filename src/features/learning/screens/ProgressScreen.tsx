import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Bookmark, ClipboardCheck, HardDrive } from 'lucide-react-native';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { useTheme } from '../../../app/providers/ThemeProvider';
import {
  EmptyState,
  GuestGateCard,
} from '../../../components/feedback/FeedbackStates';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppText } from '../../../components/ui/AppText';
import { ProgressBar } from '../../../components/ui/ProgressBar';
import { SectionHeader } from '../../../components/ui/SectionHeader';
import { useAppStore } from '../../../core/state/appStore';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'ProgressTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function ProgressScreen({ navigation }: Props) {
  const theme = useTheme();
  const session = useAppStore(state => state.session);
  const guestAttempts = useAppStore(state => state.guestQuizAttempts);
  const guestBookmarks = useAppStore(state => state.guestBookmarks);

  const isGuest = session?.kind !== 'authenticated';

  return (
    <AppScreen scroll>
      <AppText variant="screenTitle" style={styles.title}>
        My Progress
      </AppText>

      {isGuest ? (
        <View
          style={[
            styles.localBanner,
            {
              backgroundColor: theme.colors.warningSoft,
              borderRadius: theme.radius.md,
            },
          ]}
        >
          <HardDrive size={18} color={theme.colors.warning} />
          <AppText variant="bodySmall" style={styles.localText}>
            Guest Mode: Results below are stored temporarily on this device only
            and are not synced to the cloud.
          </AppText>
        </View>
      ) : null}

      {/* Summary Cards */}
      <View style={styles.statsRow}>
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
            },
          ]}
        >
          <ClipboardCheck size={20} color={theme.colors.primaryDeep} />
          <AppText variant="screenTitle" style={styles.statNum}>
            {guestAttempts.length}
          </AppText>
          <AppText variant="caption" muted>
            Local Quiz Attempts
          </AppText>
        </View>
        <View
          style={[
            styles.statCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
            },
          ]}
        >
          <Bookmark size={20} color={theme.colors.primaryDeep} />
          <AppText variant="screenTitle" style={styles.statNum}>
            {guestBookmarks.length}
          </AppText>
          <AppText variant="caption" muted>
            Saved Batches
          </AppText>
        </View>
      </View>

      <SectionHeader
        title="Recent Practice Attempts"
        subtitle={isGuest ? 'Temporary device history' : 'Synced history'}
        style={styles.sectionHeader}
      />

      {guestAttempts.length === 0 ? (
        <EmptyState
          title="No practice attempts yet"
          description="Try a Daily Quiz or Sample Mock Test in Practice to see your local score breakdown here."
          actionLabel="Go to Practice"
          onActionPress={() =>
            navigation.navigate('PracticeTab', { initialSection: 'quizzes' })
          }
        />
      ) : (
        <View style={styles.attemptsList}>
          {guestAttempts.map(attempt => {
            const ratio =
              attempt.score / Math.max(1, attempt.totalQuestions);
            return (
              <View
                key={attempt.id}
                style={[
                  styles.attemptCard,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radius.md,
                  },
                ]}
              >
                <View style={styles.attemptHead}>
                  <AppText variant="cardTitle" style={styles.attemptTitle}>
                    {attempt.quizTitle}
                  </AppText>
                  <AppText variant="label" color={theme.colors.primaryDeep}>
                    {attempt.score}/{attempt.totalQuestions}
                  </AppText>
                </View>
                <ProgressBar progress={ratio} height={6} />
                <AppText variant="caption" muted style={styles.attemptMeta}>
                  Local-only attempt • {Math.round(ratio * 100)}%
                </AppText>
              </View>
            );
          })}
        </View>
      )}

      {isGuest ? (
        <View style={styles.gateWrap}>
          <GuestGateCard
            title="Sync Progress Across Devices"
            description="Sign in with Google once Supabase backend is connected to save enrolled courses, bookmarks, and test history."
            onSignInPress={() => navigation.navigate('Welcome')}
          />
        </View>
      ) : null}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 12,
  },
  localBanner: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  localText: {
    flex: 1,
    marginLeft: 10,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    padding: 16,
  },
  statNum: {
    marginTop: 8,
    marginBottom: 2,
  },
  sectionHeader: {
    marginBottom: 12,
  },
  attemptsList: {
    gap: 10,
  },
  attemptCard: {
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  attemptHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  attemptTitle: {
    flex: 1,
    paddingRight: 8,
  },
  attemptMeta: {
    marginTop: 2,
  },
  gateWrap: {
    marginTop: 22,
  },
});
