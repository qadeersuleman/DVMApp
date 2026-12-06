import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Check, ChevronDown, ChevronLeft } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

const LEVELS = [
  'Matric (9th / 10th)',
  'FSc Pre-Medical',
  'FSc Pre-Engineering',
  'ECAT / Entry Test',
  'English Spoken',
];

export function RegisterScreen({ navigation }: Props) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [levelIdx, setLevelIdx] = useState<number | null>(null);
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(true);

  const cycleLevel = () => {
    setLevelIdx(prev => (prev === null ? 0 : (prev + 1) % LEVELS.length));
  };

  const handleSendOtp = () => {
    navigation.navigate('OtpVerification', {
      phone: phone.trim() || '0300 1234567',
      fullName: fullName.trim() || 'Ayesha Khan',
      level: levelIdx !== null ? LEVELS[levelIdx] : 'FSc Pre-Medical',
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={10}
            style={styles.backIcon}
          >
            <ChevronLeft size={22} color="#181818" strokeWidth={2.2} />
          </Pressable>
          <AppText variant="sectionTitle" color="#181818" style={styles.headerTitle}>
            Create account
          </AppText>
        </View>

        <AppText variant="body" color="#6E6E6E" style={styles.subtitle}>
          Join Dreams Virtual Academy in a minute.
        </AppText>

        <View style={styles.inputBox}>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Full name"
            placeholderTextColor="#8E8E8E"
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Mobile number"
            placeholderTextColor="#8E8E8E"
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email (optional)"
            placeholderTextColor="#8E8E8E"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        <Pressable onPress={cycleLevel} style={styles.inputBox}>
          <AppText
            variant="body"
            color={levelIdx !== null ? '#181818' : '#8E8E8E'}
            style={styles.selectText}
          >
            {levelIdx !== null ? LEVELS[levelIdx] : 'Class / Level'}
          </AppText>
          <ChevronDown size={18} color="#8E8E8E" />
        </Pressable>

        <View style={styles.inputBox}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#8E8E8E"
            secureTextEntry
            style={styles.input}
          />
        </View>

        <Pressable
          onPress={() => setAgreed(prev => !prev)}
          style={styles.termsRow}
        >
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed ? <Check size={14} color="#181818" strokeWidth={3} /> : null}
          </View>
          <AppText variant="bodySmall" color="#4A4A4A" style={styles.termsText}>
            I agree to Terms and Privacy Policy
          </AppText>
        </Pressable>

        <Pressable
          onPress={handleSendOtp}
          style={({ pressed }) => [
            styles.primaryBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.btnText}>
            Send OTP
          </AppText>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 14,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backIcon: {
    paddingRight: 10,
    paddingVertical: 4,
  },
  headerTitle: {
    fontSize: 20,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 24,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E6E6E6',
    borderRadius: 16,
    height: 54,
    paddingHorizontal: 16,
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    fontFamily: 'Manrope-Medium',
    fontSize: 15,
    color: '#181818',
    paddingVertical: 0,
  },
  selectText: {
    fontSize: 15,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 26,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#D4D4D4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: '#F2C52E',
    borderColor: '#F2C52E',
  },
  termsText: {
    fontSize: 14,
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
