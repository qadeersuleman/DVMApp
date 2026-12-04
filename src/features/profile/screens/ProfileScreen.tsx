import React from 'react';
import { Linking, Pressable, StyleSheet, Switch, View } from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  ExternalLink,
  Globe,
  LogOut,
  MessageCircle,
  Moon,
  Sun,
  Trash2,
  WifiOff,
} from 'lucide-react-native';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';
import { useTheme } from '../../../app/providers/ThemeProvider';
import { GuestGateCard } from '../../../components/feedback/FeedbackStates';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppButton } from '../../../components/ui/AppButton';
import { AppText } from '../../../components/ui/AppText';
import { Avatar, SectionHeader } from '../../../components/ui/SectionHeader';
import { appConfig } from '../../../core/config/appConfig';
import { useAppStore } from '../../../core/state/appStore';
import type { ThemeMode } from '../../../core/theme/tokens';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'ProfileTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function ProfileScreen({ navigation }: Props) {
  const theme = useTheme();
  const themeMode = useAppStore(state => state.themeMode);
  const setThemeMode = useAppStore(state => state.setThemeMode);
  const preferredLanguage = useAppStore(state => state.preferredLanguage);
  const setPreferredLanguage = useAppStore(state => state.setPreferredLanguage);
  const isOfflineSimulated = useAppStore(state => state.isOfflineSimulated);
  const setOfflineSimulated = useAppStore(state => state.setOfflineSimulated);
  const clearGuestLocalData = useAppStore(state => state.clearGuestLocalData);
  const signOut = useAppStore(state => state.signOut);

  const handleExitGuest = () => {
    signOut();
    const rootNav = navigation.getParent();
    if (rootNav) {
      rootNav.reset({
        index: 0,
        routes: [{ name: 'Welcome' }],
      });
    } else {
      navigation.navigate('Welcome');
    }
  };

  return (
    <AppScreen scroll>
      <AppText variant="screenTitle" style={styles.title}>
        Profile
      </AppText>

      {/* Guest Profile Header */}
      <View
        style={[
          styles.profileCard,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
          },
        ]}
      >
        <Avatar name="Guest Learner" size={54} highlighted />
        <View style={styles.profileText}>
          <AppText variant="sectionTitle">Guest Learner</AppText>
          <AppText variant="bodySmall" muted>
            Public preview access • Local session
          </AppText>
        </View>
      </View>

      <GuestGateCard
        title="Account & Cloud Sync"
        description="Google Sign-In and Supabase learner profiles will be enabled after backend credentials are configured."
        onSignInPress={() => navigation.navigate('Welcome')}
      />

      {/* Appearance */}
      <SectionHeader title="Appearance" style={styles.sectionSpacer} />
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
          },
        ]}
      >
        <View style={styles.themeRow}>
          {(['light', 'dark', 'system'] as ThemeMode[]).map(mode => {
            const active = themeMode === mode;
            return (
              <Pressable
                key={mode}
                onPress={() => setThemeMode(mode)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={[
                  styles.themeChip,
                  {
                    backgroundColor: active
                      ? theme.colors.brandBlack
                      : theme.colors.surfaceElevated,
                    borderColor: active
                      ? theme.colors.primary
                      : theme.colors.border,
                    borderRadius: theme.radius.sm,
                  },
                ]}
              >
                {mode === 'light' ? (
                  <Sun
                    size={15}
                    color={active ? theme.colors.primary : theme.colors.muted}
                  />
                ) : (
                  <Moon
                    size={15}
                    color={active ? theme.colors.primary : theme.colors.muted}
                  />
                )}
                <AppText
                  variant="caption"
                  color={active ? theme.colors.primary : theme.colors.text}
                  style={styles.themeLabel}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Study Preferences */}
      <SectionHeader title="Preferences & QA" style={styles.sectionSpacer} />
      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.radius.md,
          },
        ]}
      >
        <View style={styles.prefRow}>
          <View style={styles.prefLeft}>
            <Globe size={18} color={theme.colors.primaryDeep} />
            <View style={styles.prefText}>
              <AppText variant="bodyMedium">Content Language</AppText>
              <AppText variant="caption" muted>
                {preferredLanguage === 'en' ? 'English' : 'Sindhi'}
              </AppText>
            </View>
          </View>
          <Pressable
            onPress={() =>
              setPreferredLanguage(preferredLanguage === 'en' ? 'sd' : 'en')
            }
            accessibilityRole="button"
            style={[
              styles.langPill,
              {
                backgroundColor: theme.colors.primarySoft,
                borderRadius: theme.radius.pill,
              },
            ]}
          >
            <AppText variant="caption" color={theme.colors.primaryDeep}>
              Switch to {preferredLanguage === 'en' ? 'Sindhi' : 'English'}
            </AppText>
          </Pressable>
        </View>

        <View
          style={[styles.divider, { backgroundColor: theme.colors.divider }]}
        />

        <View style={styles.prefRow}>
          <View style={styles.prefLeft}>
            <WifiOff size={18} color={theme.colors.warning} />
            <View style={styles.prefText}>
              <AppText variant="bodyMedium">Simulate Offline Mode</AppText>
              <AppText variant="caption" muted>
                Test offline banner & error recovery
              </AppText>
            </View>
          </View>
          <Switch
            value={isOfflineSimulated}
            onValueChange={setOfflineSimulated}
            trackColor={{
              false: theme.colors.border,
              true: theme.colors.primary,
            }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      {/* Academy Links */}
      <SectionHeader title="Academy & Support" style={styles.sectionSpacer} />
      <View style={styles.linksGap}>
        <AppButton
          label="WhatsApp Admission & Help"
          onPress={() => {
            Linking.openURL(appConfig.whatsappSupportUrl).catch(() => {});
          }}
          variant="outline"
          fullWidth
          leftIcon={
            <MessageCircle size={18} color={theme.colors.primaryDeep} />
          }
        />
        <AppButton
          label="Visit Official Website (dreamsacademy.online)"
          onPress={() => {
            Linking.openURL(appConfig.websiteUrl).catch(() => {});
          }}
          variant="outline"
          fullWidth
          leftIcon={<ExternalLink size={18} color={theme.colors.text} />}
        />
        <AppButton
          label="Clear Local Guest History"
          onPress={clearGuestLocalData}
          variant="ghost"
          fullWidth
          leftIcon={<Trash2 size={18} color={theme.colors.muted} />}
        />
        <AppButton
          label="Return to Welcome Screen"
          onPress={handleExitGuest}
          variant="secondary"
          fullWidth
          leftIcon={<LogOut size={18} color="#FFFFFF" />}
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 14,
  },
  profileCard: {
    borderWidth: 1,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileText: {
    flex: 1,
    marginLeft: 14,
  },
  sectionSpacer: {
    marginTop: 22,
    marginBottom: 10,
  },
  card: {
    borderWidth: 1,
    padding: 14,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  themeChip: {
    flex: 1,
    minHeight: 42,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeLabel: {
    marginLeft: 6,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  prefLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  prefText: {
    marginLeft: 12,
    flex: 1,
  },
  langPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
  linksGap: {
    gap: 10,
    paddingBottom: 16,
  },
});
