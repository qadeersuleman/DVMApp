import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Eye, EyeOff, Lock, Mail, Phone } from 'lucide-react-native';
import { useTheme } from '../../../app/providers/ThemeProvider';
import type { RootStackParamList } from '../../../app/navigation/types';
import { AppInput } from '../../../components/ui/AppInput';
import { AppText } from '../../../components/ui/AppText';
import { BottomSheet } from '../../../components/ui/BottomSheet';
import { useAppStore } from '../../../core/state/appStore';
import { palette } from '../../../core/theme/tokens';
import { AuthWaveLayout } from '../components/AuthWaveLayout';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const theme = useTheme();
  const signIn = useAppStore(state => state.signIn);
  const enterAsGuest = useAppStore(state => state.enterAsGuest);

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [otpSheetVisible, setOtpSheetVisible] = useState(false);
  const [otpPhone, setOtpPhone] = useState('');
  const [otpError, setOtpError] = useState<string | undefined>();

  const primaryBg = theme.isDark ? palette.brand.gold : palette.brand.black;
  const primaryText = theme.isDark ? palette.brand.black : '#FFFFFF';
  const iconColor = theme.colors.textSecondary;

  const handleLogin = () => {
    const trimmed = identifier.trim();
    if (!trimmed) {
      setError('Please enter your email or phone number.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    setError(undefined);
    signIn(trimmed);
    navigation.replace('MainTabs', { screen: 'HomeTab' });
  };

  const handleOtpLogin = () => {
    const trimmed = otpPhone.trim();
    if (!trimmed || trimmed.length < 7) {
      setOtpError('Please enter a valid phone number.');
      return;
    }
    setOtpError(undefined);
    setOtpSheetVisible(false);
    signIn(trimmed);
    navigation.replace('MainTabs', { screen: 'HomeTab' });
  };

  const handleGuestContinue = () => {
    enterAsGuest();
    navigation.replace('MainTabs', { screen: 'HomeTab' });
  };

  return (
    <AuthWaveLayout
      title="Welcome Back!"
      subtitle="Sign in to continue your learning journey"
    >
      <View style={styles.inputsGroup}>
        <AppInput
          value={identifier}
          onChangeText={text => {
            setIdentifier(text);
            if (error) setError(undefined);
          }}
          placeholder="Email or Phone Number"
          autoCapitalize="none"
          keyboardType="email-address"
          returnKeyType="next"
          leftIcon={<Mail size={20} color={iconColor} />}
          accessibilityLabel="Email or Phone Number"
        />

        <AppInput
          value={password}
          onChangeText={text => {
            setPassword(text);
            if (error) setError(undefined);
          }}
          placeholder="Password"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          returnKeyType="done"
          onSubmitEditing={handleLogin}
          leftIcon={<Lock size={20} color={iconColor} />}
          rightElement={
            <Pressable
              onPress={() => setShowPassword(prev => !prev)}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={
                showPassword ? 'Hide password' : 'Show password'
              }
            >
              {showPassword ? (
                <Eye size={20} color={iconColor} />
              ) : (
                <EyeOff size={20} color={iconColor} />
              )}
            </Pressable>
          }
          accessibilityLabel="Password"
        />
      </View>

      {error ? (
        <AppText
          variant="caption"
          color={theme.colors.error}
          align="center"
          style={styles.errorText}
        >
          {error}
        </AppText>
      ) : null}

      <Pressable
        onPress={handleLogin}
        accessibilityRole="button"
        accessibilityLabel="Login"
        style={({ pressed }) => [
          styles.primaryButton,
          {
            backgroundColor: primaryBg,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
      >
        <AppText variant="cardTitle" color={primaryText}>
          Login
        </AppText>
      </Pressable>

      <View style={styles.dividerRow}>
        <View
          style={[styles.dividerLine, { backgroundColor: theme.colors.border }]}
        />
        <AppText variant="label" color={theme.colors.text} style={styles.orText}>
          OR
        </AppText>
        <View
          style={[styles.dividerLine, { backgroundColor: theme.colors.border }]}
        />
      </View>

      <Pressable
        onPress={() => setOtpSheetVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="Login with OTP"
        style={({ pressed }) => [
          styles.outlineButton,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.isDark
              ? theme.colors.border
              : palette.brand.black,
            opacity: pressed ? 0.85 : 1,
          },
        ]}
      >
        <Phone size={20} color={theme.colors.text} style={styles.otpIcon} />
        <AppText variant="cardTitle" color={theme.colors.text}>
          Login with OTP
        </AppText>
      </Pressable>

      <View style={styles.footerRow}>
        <AppText variant="bodySmall" color={theme.colors.textSecondary}>
          Don't have an account?{' '}
        </AppText>
        <Pressable
          onPress={() => navigation.navigate('Register')}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Sign Up"
        >
          <AppText
            variant="bodySmall"
            color={palette.brand.goldDeep}
            style={styles.linkText}
          >
            Sign Up
          </AppText>
        </Pressable>
      </View>

      <Pressable
        onPress={handleGuestContinue}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Continue as Guest"
        style={styles.guestLink}
      >
        <AppText variant="caption" muted align="center">
          Continue as Guest
        </AppText>
      </Pressable>

      <BottomSheet
        visible={otpSheetVisible}
        onClose={() => setOtpSheetVisible(false)}
        title="Login with OTP"
      >
        <View style={styles.sheetContent}>
          <AppText variant="bodySmall" muted style={styles.sheetDesc}>
            Enter your mobile number to receive a one-time verification code.
          </AppText>
          <AppInput
            value={otpPhone}
            onChangeText={text => {
              setOtpPhone(text);
              if (otpError) setOtpError(undefined);
            }}
            placeholder="03XX XXXXXXX"
            keyboardType="phone-pad"
            leftIcon={<Phone size={20} color={iconColor} />}
            error={otpError}
          />
          <Pressable
            onPress={handleOtpLogin}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.primaryButton,
              styles.sheetButton,
              {
                backgroundColor: primaryBg,
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <AppText variant="cardTitle" color={primaryText}>
              Send OTP & Continue
            </AppText>
          </Pressable>
        </View>
      </BottomSheet>
    </AuthWaveLayout>
  );
}

const styles = StyleSheet.create({
  inputsGroup: {
    gap: 14,
  },
  errorText: {
    marginTop: 10,
  },
  primaryButton: {
    height: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  orText: {
    marginHorizontal: 14,
  },
  outlineButton: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpIcon: {
    marginRight: 10,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  linkText: {
    fontWeight: '700',
  },
  guestLink: {
    marginTop: 14,
    paddingVertical: 4,
  },
  sheetContent: {
    paddingTop: 4,
    gap: 12,
  },
  sheetDesc: {
    marginBottom: 4,
  },
  sheetButton: {
    marginTop: 6,
  },
});
