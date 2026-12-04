import React, { useEffect } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../app/providers/ThemeProvider';
import { useReducedMotion } from '../../core/hooks/useCommon';
import { NetworkBanner } from '../feedback/FeedbackStates';

export interface AppScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  refreshing?: boolean;
  onRefresh?: () => void;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  animateOnMount?: boolean;
}

export function AppScreen({
  children,
  scroll = false,
  padded = true,
  refreshing = false,
  onRefresh,
  style,
  contentContainerStyle,
  header,
  footer,
  animateOnMount = true,
}: AppScreenProps) {
  const theme = useTheme();
  const reducedMotion = useReducedMotion();
  const opacity = useSharedValue(animateOnMount && !reducedMotion ? 0 : 1);
  const translateY = useSharedValue(animateOnMount && !reducedMotion ? 10 : 0);

  useEffect(() => {
    if (!animateOnMount || reducedMotion) {
      opacity.value = 1;
      translateY.value = 0;
      return;
    }
    opacity.value = withTiming(1, { duration: 210 });
    translateY.value = withTiming(0, { duration: 220 });
  }, [animateOnMount, opacity, reducedMotion, translateY]);

  const enterStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={[
        styles.safe,
        { backgroundColor: theme.colors.background },
        style,
      ]}
    >
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
      />
      <NetworkBanner />
      {header}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {scroll ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            refreshControl={
              onRefresh ? (
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  tintColor={theme.colors.primary}
                  colors={[theme.colors.primaryDeep]}
                />
              ) : undefined
            }
            contentContainerStyle={[
              padded ? styles.paddedContent : undefined,
              styles.scrollContent,
              contentContainerStyle,
            ]}
          >
            <Animated.View style={[styles.flex, enterStyle]}>
              {children}
            </Animated.View>
          </ScrollView>
        ) : (
          <Animated.View
            style={[
              styles.flex,
              padded ? styles.paddedNoScroll : undefined,
              enterStyle,
              contentContainerStyle,
            ]}
          >
            {children}
          </Animated.View>
        )}
        {footer}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  paddedContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  paddedNoScroll: {
    paddingHorizontal: 16,
  },
  scrollContent: {
    paddingBottom: 28,
  },
});
