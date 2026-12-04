import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { CheckCircle2, Lock, Play } from 'lucide-react-native';
import { useTheme } from '../../app/providers/ThemeProvider';
import { AppText } from './AppText';

export interface LessonRowProps {
  index: number;
  title: string;
  durationLabel: string;
  isPublicPreview: boolean;
  isCompleted?: boolean;
  onPress: () => void;
}

export function LessonRow({
  index,
  title,
  durationLabel,
  isPublicPreview,
  isCompleted = false,
  onPress,
}: LessonRowProps) {
  const theme = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Lesson ${index}: ${title}, ${durationLabel}`}
      style={({ pressed }) => [
        styles.row,
        {
          backgroundColor: pressed
            ? theme.colors.surfaceElevated
            : theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md,
        },
      ]}
    >
      <View
        style={[
          styles.iconBox,
          {
            backgroundColor: isCompleted
              ? theme.colors.successSoft
              : isPublicPreview
              ? theme.colors.primarySoft
              : theme.colors.surfaceElevated,
          },
        ]}
      >
        {isCompleted ? (
          <CheckCircle2 size={18} color={theme.colors.success} />
        ) : isPublicPreview ? (
          <Play size={16} color={theme.colors.primaryDeep} />
        ) : (
          <Lock size={16} color={theme.colors.muted} />
        )}
      </View>
      <View style={styles.textWrap}>
        <AppText variant="bodyMedium" numberOfLines={2}>
          {index}. {title}
        </AppText>
        <View style={styles.metaRow}>
          <AppText variant="caption" muted>
            {durationLabel}
          </AppText>
          <AppText
            variant="caption"
            color={
              isPublicPreview ? theme.colors.success : theme.colors.warning
            }
            style={styles.tag}
          >
            {isPublicPreview ? '• Free Preview' : '• Enrolled Only'}
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
    minHeight: 62,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textWrap: {
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  tag: {
    marginLeft: 8,
  },
});
