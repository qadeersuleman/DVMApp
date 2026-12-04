import React, { useEffect } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {
  AlertTriangle,
  BookOpen,
  Lock,
  WifiOff,
} from 'lucide-react-native';
import { useTheme } from '../../app/providers/ThemeProvider';
import { useReducedMotion } from '../../core/hooks/useCommon';
import { useAppStore } from '../../core/state/appStore';
import { AppButton } from '../ui/AppButton';
import { AppText } from '../ui/AppText';

export interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({
  width = '100%',
  height = 16,
  borderRadius = 10,
  style,
}: SkeletonProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(0.55);

  useEffect(() => {
    if (reducedMotion) {
      opacity.value = 0.65;
      return;
    }
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.95, { duration: 650 }),
        withTiming(0.45, { duration: 650 }),
      ),
      -1,
      false,
    );
  }, [opacity, reducedMotion]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: theme.colors.border,
        },
        animStyle,
        style,
      ]}
    />
  );
}

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onActionPress?: () => void;
  icon?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onActionPress,
  icon,
}: EmptyStateProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.stateCard,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md,
        },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: theme.colors.primarySoft },
        ]}
      >
        {icon ?? <BookOpen size={24} color={theme.colors.primaryDeep} />}
      </View>
      <AppText variant="cardTitle" align="center" style={styles.stateTitle}>
        {title}
      </AppText>
      <AppText variant="bodySmall" muted align="center" style={styles.stateDesc}>
        {description}
      </AppText>
      {actionLabel && onActionPress ? (
        <AppButton
          label={actionLabel}
          onPress={onActionPress}
          variant="outline"
          style={styles.stateBtn}
        />
      ) : null}
    </View>
  );
}

export interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Unable to load content',
  message,
  onRetry,
}: ErrorStateProps) {
  const theme = useTheme();

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.stateCard,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.errorSoft,
          borderRadius: theme.radius.md,
        },
      ]}
    >
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: theme.colors.errorSoft },
        ]}
      >
        <AlertTriangle size={24} color={theme.colors.error} />
      </View>
      <AppText variant="cardTitle" align="center" style={styles.stateTitle}>
        {title}
      </AppText>
      <AppText variant="bodySmall" muted align="center" style={styles.stateDesc}>
        {message}
      </AppText>
      {onRetry ? (
        <AppButton
          label="Try again"
          onPress={onRetry}
          variant="primary"
          style={styles.stateBtn}
        />
      ) : null}
    </View>
  );
}

export function NetworkBanner() {
  const theme = useTheme();
  const isOffline = useAppStore(state => state.isOfflineSimulated);

  if (!isOffline) {
    return null;
  }

  return (
    <View
      accessibilityRole="alert"
      style={[
        styles.networkBanner,
        { backgroundColor: theme.colors.warningSoft },
      ]}
    >
      <WifiOff size={15} color={theme.colors.warning} />
      <AppText
        variant="caption"
        color={theme.colors.warning}
        style={styles.networkText}
      >
        Offline mode active — showing cached sample content
      </AppText>
    </View>
  );
}

export interface GuestGateCardProps {
  title: string;
  description: string;
  onSignInPress: () => void;
}

export function GuestGateCard({
  title,
  description,
  onSignInPress,
}: GuestGateCardProps) {
  const theme = useTheme();

  return (
    <View
      style={[
        styles.gateCard,
        {
          backgroundColor: theme.colors.brandBlack,
          borderColor: theme.colors.brandCharcoal,
          borderRadius: theme.radius.lg,
        },
      ]}
    >
      <View style={styles.gateHeader}>
        <View
          style={[
            styles.gateIconWrap,
            { backgroundColor: theme.colors.brandCharcoal },
          ]}
        >
          <Lock size={18} color={theme.colors.primary} />
        </View>
        <View style={styles.gateTextWrap}>
          <AppText variant="cardTitle" color="#FFFFFF">
            {title}
          </AppText>
          <AppText
            variant="bodySmall"
            color="#B5B5B5"
            style={styles.gateDesc}
          >
            {description}
          </AppText>
        </View>
      </View>
      <AppButton
        label="Sign in / Account options"
        onPress={onSignInPress}
        variant="primary"
        fullWidth
        style={styles.gateBtn}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  stateCard: {
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    marginVertical: 12,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  stateTitle: {
    marginBottom: 6,
  },
  stateDesc: {
    maxWidth: 280,
  },
  stateBtn: {
    marginTop: 16,
    minWidth: 140,
  },
  networkBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  networkText: {
    marginLeft: 6,
  },
  gateCard: {
    borderWidth: 1,
    padding: 18,
  },
  gateHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  gateIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  gateTextWrap: {
    flex: 1,
  },
  gateDesc: {
    marginTop: 4,
  },
  gateBtn: {
    marginTop: 16,
  },
});
