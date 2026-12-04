import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ArrowLeft,
  CheckCircle2,
  Pause,
  Play,
  Volume2,
} from 'lucide-react-native';
import type { RootStackParamList } from '../../../app/navigation/types';
import { useTheme } from '../../../app/providers/ThemeProvider';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppText } from '../../../components/ui/AppText';
import { ProgressBar } from '../../../components/ui/ProgressBar';

type Props = NativeStackScreenProps<RootStackParamList, 'LessonPlayer'>;

export function LessonPlayerScreen({ navigation, route }: Props) {
  const theme = useTheme();
  const { title, subtitle, durationLabel, language, summary, keyPoints } =
    route.params;
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <AppScreen
      scroll
      header={
        <View style={styles.topBar}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Back from lesson player"
            style={styles.backBtn}
          >
            <ArrowLeft size={22} color={theme.colors.text} />
          </Pressable>
          <AppText variant="cardTitle" numberOfLines={1} style={styles.topTitle}>
            Lesson Player
          </AppText>
        </View>
      }
    >
      {/* Minimal-chrome Video Stage */}
      <View
        style={[
          styles.playerStage,
          {
            backgroundColor: theme.colors.brandBlack,
            borderRadius: theme.radius.lg,
          },
        ]}
      >
        <View style={styles.stageTop}>
          <AppText variant="caption" color={theme.colors.primary}>
            PUBLIC PREVIEW • {language}
          </AppText>
          <Volume2 size={18} color="#B5B5B5" />
        </View>

        <Pressable
          onPress={() => setIsPlaying(p => !p)}
          accessibilityRole="button"
          accessibilityLabel={isPlaying ? 'Pause lecture' : 'Play lecture'}
          style={[
            styles.playCircle,
            { backgroundColor: theme.colors.primary },
          ]}
        >
          {isPlaying ? (
            <Pause size={28} color={theme.colors.onPrimary} />
          ) : (
            <Play size={28} color={theme.colors.onPrimary} />
          )}
        </Pressable>

        <View style={styles.stageBottom}>
          <AppText variant="caption" color="#FFFFFF" style={styles.stageStatus}>
            {isPlaying
              ? 'Playing preview stream placeholder...'
              : 'Tap play to preview lecture'}
          </AppText>
          <ProgressBar progress={isPlaying ? 0.35 : 0.1} height={6} />
          <View style={styles.timeRow}>
            <AppText variant="caption" color="#B5B5B5">
              {isPlaying ? '04:12' : '00:00'}
            </AppText>
            <AppText variant="caption" color="#B5B5B5">
              {durationLabel}
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.content}>
        <AppText variant="caption" color={theme.colors.primaryDeep}>
          {subtitle}
        </AppText>
        <AppText variant="screenTitle" style={styles.title}>
          {title}
        </AppText>
        <AppText variant="body" muted>
          {summary}
        </AppText>

        <View
          style={[
            styles.notesBox,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
            },
          ]}
        >
          <AppText variant="cardTitle" style={styles.notesTitle}>
            Key Lecture Takeaways
          </AppText>
          {keyPoints.map((pt, idx) => (
            <View key={idx} style={styles.pointRow}>
              <CheckCircle2 size={16} color={theme.colors.success} />
              <AppText variant="bodySmall" style={styles.pointText}>
                {pt}
              </AppText>
            </View>
          ))}
        </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  topTitle: {
    flex: 1,
  },
  playerStage: {
    height: 220,
    padding: 16,
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  stageTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageBottom: {
    gap: 6,
  },
  stageStatus: {
    marginBottom: 2,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  content: {
    gap: 8,
  },
  title: {
    marginBottom: 4,
  },
  notesBox: {
    borderWidth: 1,
    padding: 16,
    marginTop: 12,
    gap: 10,
  },
  notesTitle: {
    marginBottom: 2,
  },
  pointRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  pointText: {
    flex: 1,
    marginLeft: 8,
  },
});
