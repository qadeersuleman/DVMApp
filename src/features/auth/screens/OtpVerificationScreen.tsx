import React, { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronLeft } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { useAppStore } from '../../../core/state/appStore';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'OtpVerification'>;

export function OtpVerificationScreen({ navigation, route }: Props) {
  const signIn = useAppStore(state => state.signIn);
  const phone = route.params?.phone || '0300 1234567';
  const [digits, setDigits] = useState(['4', '8', '2', '']);
  const [secondsLeft, setSecondsLeft] = useState(24);
  const inputRefs = useRef<Array<React.ComponentRef<typeof TextInput> | null>>([]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/[^0-9]/g, '').slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    if (clean && index < 3) {
      const nextInput = inputRefs.current[index + 1];
      if (nextInput && typeof nextInput.focus === 'function') {
        nextInput.focus();
      }
    }
  };

  const handleVerify = () => {
    signIn('user-ayesha');
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs', params: { screen: 'HomeTab' } }],
    });
  };

  const activeIndex = digits.findIndex(d => d === '');
  const focusedIdx = activeIndex === -1 ? 3 : activeIndex;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={10}
            style={styles.backIcon}
          >
            <ChevronLeft size={22} color="#181818" strokeWidth={2.2} />
          </Pressable>
          <AppText variant="sectionTitle" color="#181818" style={styles.headerTitle}>
            Verify number
          </AppText>
        </View>

        <AppText variant="display" color="#181818" style={styles.title}>
          Enter the 4-digit code
        </AppText>
        <AppText variant="body" color="#6E6E6E" style={styles.subtitle}>
          We sent it by SMS to {phone}.
        </AppText>

        <View style={styles.otpRow}>
          {digits.map((digit, idx) => {
            const isFocused = idx === focusedIdx;
            return (
              <View
                key={idx}
                style={[
                  styles.otpBox,
                  isFocused ? styles.otpBoxActive : styles.otpBoxIdle,
                ]}
              >
                <TextInput
                  ref={el => {
                    inputRefs.current[idx] = el;
                  }}
                  value={digit}
                  onChangeText={text => handleChange(idx, text)}
                  keyboardType="number-pad"
                  maxLength={1}
                  style={styles.otpInput}
                  textAlign="center"
                />
              </View>
            );
          })}
        </View>

        <Pressable
          onPress={() => {
            if (secondsLeft === 0) {
              setSecondsLeft(24);
            }
          }}
          style={styles.resendWrap}
        >
          <AppText variant="bodySmall" color="#6E6E6E">
            {secondsLeft > 0
              ? `Resend code in 00:${String(secondsLeft).padStart(2, '0')}`
              : 'Resend code'}
          </AppText>
        </Pressable>

        <Pressable
          onPress={handleVerify}
          style={({ pressed }) => [
            styles.primaryBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.btnText}>
            Verify and continue
          </AppText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backIcon: {
    paddingRight: 10,
    paddingVertical: 4,
  },
  headerTitle: {
    fontSize: 20,
  },
  title: {
    fontSize: 26,
    lineHeight: 33,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 28,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 24,
  },
  otpBox: {
    flex: 1,
    height: 76,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  otpBoxIdle: {
    borderWidth: 1,
    borderColor: '#E6E6E6',
  },
  otpBoxActive: {
    borderWidth: 2,
    borderColor: '#F2C52E',
  },
  otpInput: {
    width: '100%',
    height: '100%',
    fontFamily: 'Manrope-Bold',
    fontSize: 26,
    color: '#181818',
  },
  resendWrap: {
    alignItems: 'center',
    marginBottom: 26,
  },
  primaryBtn: {
    backgroundColor: '#F2C52E',
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 16,
    fontFamily: 'Manrope-Bold',
  },
});
