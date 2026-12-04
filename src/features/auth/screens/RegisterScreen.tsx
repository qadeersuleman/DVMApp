import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Eye, EyeOff, Lock, Mail, User } from 'lucide-react-native';
import { useTheme } from '../../../app/providers/ThemeProvider';
import type { RootStackParamList } from '../../../app/navigation/types';
import { AppInput } from '../../../components/ui/AppInput';
import { AppText } from '../../../components/ui/AppText';
import { useAppStore } from '../../../core/state/appStore';
import { palette } from '../../../core/theme/tokens';
import { AuthWaveLayout } from '../components/AuthWaveLayout';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const theme = useTheme();
  const signIn = useAppStore(state => state.signIn);

  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const primaryBg = theme.isDark ? palette.brand.gold : palette.brand.black;
  const primaryText = theme.isDark ? palette.brand.black : '#FFFFFF';
  const iconColor = theme.colors.textSecondary;

  const handleRegister = () => {
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    const trimmedIdentifier = identifier.trim();
    if (!trimmedIdentifier) {
      setError('Please enter your email or phone number.');
      return;
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError(undefined);
    signIn(trimmedIdentifier);
    navigation.replace('MainTabs', { screen: 'HomeTab' });
  };

  return (
    <AuthWaveLayout
      title="Create Account"
      subtitle="Sign up to start your learning journey"
      onBack={() => navigation.goBack()}
    >
      <View style={styles.inputsGroup}>
        <AppInput
          value={fullName}
          onChangeText={text => {
            setFullName(text);
            if (error) setError(undefined);
          }}
          placeholder="Full Name"
          autoCapitalize="words"
          returnKeyType="next"
          leftIcon={<User size={20} color={iconColor} />}
          accessibilityLabel="Full Name"
        />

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
          returnKeyType="next"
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

        <AppInput
          value={confirmPassword}
          onChangeText={text => {
            setConfirmPassword(text);
            if (error) setError(undefined);
          }}
          placeholder="Confirm Password"
          secureTextEntry={!showConfirmPassword}
          autoCapitalize="none"
          returnKeyType="done"
          onSubmitEditing={handleRegister}
          leftIcon={<Lock size={20} color={iconColor} />}
          rightElement={
            <Pressable
              onPress={() => setShowConfirmPassword(prev => !prev)}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel={
                showConfirmPassword
                  ? 'Hide confirm password'
                  : 'Show confirm password'
              }
            >
              {showConfirmPassword ? (
                <Eye size={20} color={iconColor} />
              ) : (
                <EyeOff size={20} color={iconColor} />
              )}
            </Pressable>
          }
          accessibilityLabel="Confirm Password"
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
        onPress={handleRegister}
        accessibilityRole="button"
        accessibilityLabel="Sign Up"
        style={({ pressed }) => [
          styles.primaryButton,
          {
            backgroundColor: primaryBg,
            opacity: pressed ? 0.9 : 1,
          },
        ]}
      >
        <AppText variant="cardTitle" color={primaryText}>
          Sign Up
        </AppText>
      </Pressable>

      <View style={styles.footerRow}>
        <AppText variant="bodySmall" color={theme.colors.textSecondary}>
          Already have an account?{' '}
        </AppText>
        <Pressable
          onPress={() => navigation.navigate('Login')}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Login"
        >
          <AppText
            variant="bodySmall"
            color={palette.brand.goldDeep}
            style={styles.linkText}
          >
            Login
          </AppText>
        </Pressable>
      </View>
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
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  linkText: {
    fontWeight: '700',
  },
});
