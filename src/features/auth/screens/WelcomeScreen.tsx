import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowRight, Info, ShieldCheck, UserRound } from 'lucide-react-native';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppButton } from '../../../components/ui/AppButton';
import { AppText } from '../../../components/ui/AppText';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { useTheme } from '../../../app/providers/ThemeProvider';
import type { RootStackParamList } from '../../../app/navigation/types';
import { appConfig } from '../../../core/config/appConfig';
import { useAppStore } from '../../../core/state/appStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  const theme = useTheme();
  const enterAsGuest = useAppStore(state => state.enterAsGuest);
  const [googleInfoVisible, setGoogleInfoVisible] = useState(false);

  const handleContinueAsGuest = () => {
    enterAsGuest();
    navigation.replace('MainTabs', { screen: 'HomeTab' });
  };

  return (
    <AppScreen scroll>
      <View style={styles.container}>
        <View
          style={[
            styles.brandHero,
            {
              backgroundColor: theme.colors.brandBlack,
              borderColor: theme.colors.brandCharcoal,
              borderRadius: theme.radius.lg,
            },
          ]}
        >
          <View style={styles.logoSurface}>
            <Image
              source={require('../../../assets/images/dreams-logo.png')}
              style={styles.logo}
              resizeMode="contain"
              accessibilityLabel="Dreams Virtual Academy logo"
            />
          </View>
          <AppText variant="screenTitle" color="#FFFFFF" style={styles.heroTitle}>
            Sindh’s Virtual Science & Test Prep Academy
          </AppText>
          <AppText variant="bodySmall" color="#B5B5B5" style={styles.heroSub}>
            STBB Classes 7–12 • STS / IBA Sukkur • JST & PST preparation in
            Sindhi & English.
          </AppText>
        </View>

        <View style={styles.actionsSection}>
          <AppButton
            label="Login / Sign Up"
            onPress={() => navigation.navigate('Login')}
            variant="primary"
            fullWidth
            rightIcon={<ArrowRight size={18} color={theme.colors.onPrimary} />}
            accessibilityHint="Sign in with email, phone, or OTP, or create a new account"
          />

          <AppButton
            label="Continue as Guest"
            onPress={handleContinueAsGuest}
            variant="secondary"
            fullWidth
            leftIcon={<UserRound size={18} color="#FFFFFF" />}
            rightIcon={<ArrowRight size={18} color="#FFFFFF" />}
            accessibilityHint="Enter the app immediately to browse public lectures, notes, and quizzes"
          />

          <View style={styles.dividerRow}>
            <View
              style={[styles.dividerLine, { backgroundColor: theme.colors.border }]}
            />
            <AppText variant="caption" muted style={styles.dividerText}>
              Account Sign-In (Supabase Pending)
            </AppText>
            <View
              style={[styles.dividerLine, { backgroundColor: theme.colors.border }]}
            />
          </View>

          <AppButton
            label={
              appConfig.auth.googleEnabled
                ? 'Continue with Google'
                : 'Continue with Google (Coming Soon)'
            }
            onPress={() => setGoogleInfoVisible(true)}
            variant="outline"
            fullWidth
            accessibilityHint="Shows Google and Supabase integration status"
          />

          <View
            style={[
              styles.disclosureBox,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radius.md,
              },
            ]}
          >
            <ShieldCheck size={18} color={theme.colors.primaryDeep} />
            <AppText variant="bodySmall" muted style={styles.disclosureText}>
              As a Guest, you can browse batches, watch public lectures, read
              notes, and try public quizzes. Cloud progress sync and enrolled
              batch access will unlock once Supabase & Google Sign-In are
              connected.
            </AppText>
          </View>
        </View>
      </View>

      <BottomSheet
        visible={googleInfoVisible}
        onClose={() => setGoogleInfoVisible(false)}
        title="Google Sign-In Setup Status"
      >
        <View style={styles.sheetBody}>
          <View
            style={[
              styles.sheetNotice,
              {
                backgroundColor: theme.colors.primarySoft,
                borderRadius: theme.radius.md,
              },
            ]}
          >
            <Info size={20} color={theme.colors.primaryDeep} />
            <AppText variant="bodySmall" style={styles.sheetNoticeText}>
              Supabase URL/keys and Google OAuth SHA fingerprints are not
              configured yet. You can explore the full public academy right now
              with Continue as Guest.
            </AppText>
          </View>
          <AppButton
            label="Continue as Guest Now"
            onPress={() => {
              setGoogleInfoVisible(false);
              handleContinueAsGuest();
            }}
            variant="primary"
            fullWidth
            style={styles.sheetBtn}
          />
        </View>
      </BottomSheet>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 12,
  },
  brandHero: {
    padding: 22,
    borderWidth: 1,
    marginBottom: 24,
  },
  logoSurface: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignSelf: 'flex-start',
    marginBottom: 18,
  },
  logo: {
    width: 170,
    height: 54,
  },
  heroTitle: {
    marginBottom: 8,
  },
  heroSub: {
    lineHeight: 20,
  },
  actionsSection: {
    gap: 14,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 10,
  },
  disclosureBox: {
    borderWidth: 1,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 4,
  },
  disclosureText: {
    flex: 1,
    marginLeft: 10,
  },
  sheetBody: {
    paddingTop: 4,
  },
  sheetNotice: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  sheetNoticeText: {
    flex: 1,
    marginLeft: 10,
  },
  sheetBtn: {
    marginTop: 16,
  },
});
