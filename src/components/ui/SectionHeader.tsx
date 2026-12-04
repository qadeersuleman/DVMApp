import React from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useTheme } from '../../app/providers/ThemeProvider';
import { AppText } from './AppText';

export interface AvatarProps {
  name: string;
  size?: number;
  highlighted?: boolean;
}

export function Avatar({ name, size = 42, highlighted = false }: AvatarProps) {
  const theme = useTheme();
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: theme.colors.brandCharcoal,
          borderColor: highlighted ? theme.colors.primary : theme.colors.border,
          borderWidth: highlighted ? 2 : 1,
        },
      ]}
      accessibilityLabel={`${name} avatar`}
    >
      <AppText
        variant="cardTitle"
        color={theme.colors.primary}
        style={{ fontSize: Math.round(size * 0.36) }}
      >
        {initials || 'DA'}
      </AppText>
    </View>
  );
}

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
  style?: ViewStyle;
}

export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onActionPress,
  style,
}: SectionHeaderProps) {
  const theme = useTheme();

  return (
    <View style={[styles.sectionRow, style]}>
      <View style={styles.sectionText}>
        <AppText variant="sectionTitle">{title}</AppText>
        {subtitle ? (
          <AppText variant="bodySmall" muted style={styles.subtitle}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={`${actionLabel} ${title}`}
          style={styles.actionBtn}
        >
          <AppText variant="caption" color={theme.colors.primaryDeep}>
            {actionLabel}
          </AppText>
          <ChevronRight size={15} color={theme.colors.primaryDeep} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionText: {
    flex: 1,
    paddingRight: 12,
  },
  subtitle: {
    marginTop: 2,
  },
  actionBtn: {
    minHeight: 36,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
});
