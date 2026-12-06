import React, { useEffect } from 'react';
import { Image, Pressable, StatusBar, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppText } from '../../../components/ui/AppText';
import { useAppStore } from '../../../core/state/appStore';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  const hasCompletedOnboarding = useAppStore(
    state => state.hasCompletedOnboarding,
  );
  const session = useAppStore(state => state.session);

  const navigateNext = () => {
    if (session) {
      navigation.replace('MainTabs', { screen: 'HomeTab' });
    } else if (!hasCompletedOnboarding) {
      navigation.replace('Onboarding');
    } else {
      navigation.replace('Login');
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      navigateNext();
    }, 1100);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Pressable
      onPress={navigateNext}
      accessibilityLabel="Dreams Virtual Academy splash screen"
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" />
      <View style={styles.center}>
        <Image
          source={require('../../../assets/images/dreams-logo.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Dreams Virtual Academy logo"
        />
        <AppText variant="body" color="#6E6E6E" style={styles.tagline}>
          Learn anywhere. Succeed everywhere.
        </AppText>
      </View>

      <View style={styles.dotsRow}>
        <View style={[styles.dot, styles.dotActive]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 56,
    paddingHorizontal: 24,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 280,
    height: 98,
    marginBottom: 14,
  },
  tagline: {
    fontSize: 15,
    letterSpacing: 0.1,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#D4D4D4',
  },
  dotActive: {
    width: 26,
    backgroundColor: '#F2C52E',
  },
});
