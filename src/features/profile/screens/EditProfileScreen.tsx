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
import { Plus } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { UI_USER } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'EditProfile'>;

export function EditProfileScreen({ navigation }: Props) {
  const [name, setName] = useState(UI_USER.name);
  const [phone, setPhone] = useState(UI_USER.phone);
  const [email, setEmail] = useState(UI_USER.email);
  const [level, setLevel] = useState(UI_USER.level);
  const [city, setCity] = useState(UI_USER.city);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Edit profile" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <AppText variant="display" color="#181818" style={styles.avatarText}>
              {UI_USER.initials}
            </AppText>
            <View style={styles.plusBadge}>
              <Plus size={14} color="#FFFFFF" strokeWidth={2.5} />
            </View>
          </View>
        </View>

        <View style={styles.inputBox}>
          <TextInput value={name} onChangeText={setName} style={styles.input} />
        </View>
        <View style={styles.inputBox}>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>
        <View style={styles.inputBox}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
          />
        </View>
        <View style={styles.inputBox}>
          <TextInput value={level} onChangeText={setLevel} style={styles.input} />
        </View>
        <View style={styles.inputBox}>
          <TextInput value={city} onChangeText={setCity} style={styles.input} />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.saveBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Save changes
          </AppText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  avatarWrap: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 26,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 26,
  },
  plusBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#181818',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    height: 54,
    paddingHorizontal: 16,
    justifyContent: 'center',
    marginBottom: 14,
  },
  input: {
    fontFamily: 'Manrope-Medium',
    fontSize: 15,
    color: '#181818',
    paddingVertical: 0,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  saveBtn: {
    height: 52,
    borderRadius: 16,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bold: {
    fontFamily: 'Manrope-Bold',
  },
});
