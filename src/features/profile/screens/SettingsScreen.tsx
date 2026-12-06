import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, Download, Lock, Users } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export function SettingsScreen({ navigation }: Props) {
  const [classReminders, setClassReminders] = useState(true);
  const [quizAlerts, setQuizAlerts] = useState(true);
  const [wifiOnly, setWifiOnly] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const prefs = [
    { label: 'Class reminders', value: classReminders, onChange: setClassReminders },
    { label: 'Quiz alerts', value: quizAlerts, onChange: setQuizAlerts },
    { label: 'Download on Wi-Fi only', value: wifiOnly, onChange: setWifiOnly },
    { label: 'Dark mode', value: darkMode, onChange: setDarkMode },
  ];

  const accountItems = [
    { label: 'Change password', icon: <Lock size={18} color="#181818" /> },
    { label: 'Downloads and storage', icon: <Download size={18} color="#181818" /> },
    { label: 'Language: English', icon: <Users size={18} color="#181818" /> },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Settings" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Preferences
        </AppText>

        <View style={styles.card}>
          {prefs.map((item, idx) => (
            <View
              key={item.label}
              style={[styles.prefRow, idx < prefs.length - 1 && styles.divider]}
            >
              <AppText variant="cardTitle" color="#181818">
                {item.label}
              </AppText>
              <Switch
                value={item.value}
                onValueChange={item.onChange}
                trackColor={{ false: '#D6D8DF', true: '#F2C52E' }}
                thumbColor="#FFFFFF"
              />
            </View>
          ))}
        </View>

        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Account
        </AppText>

        <View style={styles.card}>
          {accountItems.map((item, idx) => (
            <Pressable
              key={item.label}
              style={[
                styles.accRow,
                idx < accountItems.length - 1 && styles.divider,
              ]}
            >
              <View style={styles.iconBox}>{item.icon}</View>
              <AppText variant="cardTitle" color="#181818" style={styles.accLabel}>
                {item.label}
              </AppText>
              <ChevronRight size={18} color="#737373" />
            </Pressable>
          ))}
        </View>
      </ScrollView>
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
    paddingBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 22,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  accRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FDF4D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  accLabel: {
    flex: 1,
  },
});
