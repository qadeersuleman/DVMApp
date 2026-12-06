import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Lock } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { useAppStore } from '../../../core/state/appStore';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const signIn = useAppStore(state => state.signIn);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [secure, setSecure] = useState(true);

  const handleLogin = () => {
    signIn('user-ayesha');
    navigation.replace('MainTabs', { screen: 'HomeTab' });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={require('../../../assets/images/dreams-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <AppText variant="display" color="#181818" style={styles.title}>
          Welcome back
        </AppText>
        <AppText variant="body" color="#6E6E6E" style={styles.subtitle}>
          Log in to continue learning.
        </AppText>

        <View style={styles.inputBox}>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="03xx xxxxxxx"
            placeholderTextColor="#181818"
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        <View style={styles.inputBox}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor="#8E8E8E"
            secureTextEntry={secure}
            style={styles.input}
          />
          <Pressable
            onPress={() => setSecure(prev => !prev)}
            hitSlop={10}
            style={styles.iconBtn}
          >
            <Lock size={18} color="#8E8E8E" />
          </Pressable>
        </View>

        <Pressable
          onPress={handleLogin}
          hitSlop={8}
          style={styles.forgotWrap}
        >
          <AppText variant="bodySmall" color="#181818" style={styles.boldText}>
            Forgot password?
          </AppText>
        </Pressable>

        <Pressable
          onPress={handleLogin}
          style={({ pressed }) => [
            styles.primaryBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.btnText}>
            Log in
          </AppText>
        </Pressable>

        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <AppText variant="bodySmall" color="#8E8E8E" style={styles.orText}>
            or
          </AppText>
          <View style={styles.dividerLine} />
        </View>

        <Pressable
          onPress={handleLogin}
          style={({ pressed }) => [
            styles.outlineBtn,
            pressed && { backgroundColor: '#FAFAFA' },
          ]}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.btnText}>
            Continue with Google
          </AppText>
        </Pressable>

        <View style={styles.bottomRow}>
          <AppText variant="bodySmall" color="#6E6E6E">
            New here?{' '}
          </AppText>
          <Pressable onPress={() => navigation.navigate('Register')} hitSlop={8}>
            <AppText variant="bodySmall" color="#181818" style={styles.boldText}>
              Create account
            </AppText>
          </Pressable>
        </View>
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
    paddingTop: 28,
    paddingBottom: 32,
  },
  logo: {
    width: 196,
    height: 68,
    marginBottom: 28,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 28,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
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
  iconBtn: {
    paddingLeft: 8,
  },
  forgotWrap: {
    alignSelf: 'flex-end',
    marginTop: 2,
    marginBottom: 24,
  },
  boldText: {
    fontFamily: 'Manrope-SemiBold',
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
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#EAEAEA',
  },
  orText: {
    marginHorizontal: 14,
  },
  outlineBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E6E6E6',
    height: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 28,
  },
});
