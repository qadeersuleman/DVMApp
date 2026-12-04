import React, { useEffect } from 'react';
import { Image, Pressable, StatusBar, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppText } from '../../../components/ui/AppText';
import { useAppStore } from '../../../core/state/appStore';
import { palette } from '../../../core/theme/tokens';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  const hasCompletedOnboarding = useAppStore(
    state => state.hasCompletedOnboarding,
  );
  const session = useAppStore(state => state.session);

  const logoScale = useSharedValue(0.92);
  const logoOpacity = useSharedValue(0);

  useEffect(() => {
    logoScale.value = withTiming(1, { duration: 420 });
    logoOpacity.value = withTiming(1, { duration: 380 });

    const timer = setTimeout(() => {
      if (session) {
        navigation.replace('MainTabs', { screen: 'HomeTab' });
      } else if (!hasCompletedOnboarding) {
        navigation.replace('Onboarding');
      } else {
        navigation.replace('Welcome');
      }
    }, 950);

    return () => clearTimeout(timer);
  }, [hasCompletedOnboarding, logoOpacity, logoScale, navigation, session]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const handleSkip = () => {
    if (session) {
      navigation.replace('MainTabs', { screen: 'HomeTab' });
    } else if (!hasCompletedOnboarding) {
      navigation.replace('Onboarding');
    } else {
      navigation.replace('Welcome');
    }
  };

  return (
    <Pressable
      onPress={handleSkip}
      accessibilityLabel="Dreams Virtual Academy splash screen. Tap to continue."
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      <Animated.View style={[styles.center, animStyle]}>
        <View style={styles.logoCard}>
          <Image
            source={require('../../../assets/images/dreams-logo.png')}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="Dreams Virtual Academy logo"
          />
        </View>
        <View style={styles.goldBar} />
        <AppText variant="caption" color="#B5B5B5" style={styles.tagline}>
          STBB • STS / IBA Sukkur • JST / PST
        </AppText>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.brand.black,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  center: {
    alignItems: 'center',
  },
  logoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 14,
    borderWidth: 2,
    borderColor: palette.brand.gold,
  },
  logo: {
    width: 220,
    height: 76,
  },
  goldBar: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: palette.brand.gold,
    marginTop: 22,
    marginBottom: 12,
  },
  tagline: {
    letterSpacing: 0.6,
  },
});
