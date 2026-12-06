import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Award,
  Bell,
  BookOpen,
  ChevronRight,
  Heart,
  HelpCircle,
  LogOut,
  ShoppingCart,
  SlidersHorizontal,
  User,
} from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { useAppStore } from '../../../core/state/appStore';
import { UI_USER } from '../../../data/mock/uiScreensData';
import type {
  MainTabParamList,
  RootStackParamList,
} from '../../../app/navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'ProfileTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

interface MenuRowItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onPress: () => void;
}

export function ProfileScreen({ navigation }: Props) {
  const signOut = useAppStore(state => state.signOut);

  const primaryItems: MenuRowItem[] = [
    {
      id: 'edit',
      label: 'Edit profile',
      icon: <User size={18} color="#181818" />,
      onPress: () => navigation.navigate('EditProfile'),
    },
    {
      id: 'courses',
      label: 'My courses',
      icon: <BookOpen size={18} color="#181818" />,
      onPress: () => navigation.navigate('LearnTab'),
    },
    {
      id: 'certs',
      label: 'Certificates',
      icon: <Award size={18} color="#181818" />,
      onPress: () => navigation.navigate('Certificates'),
    },
    {
      id: 'payments',
      label: 'Payment history',
      icon: <ShoppingCart size={18} color="#181818" />,
      onPress: () => navigation.navigate('PaymentHistory'),
    },
    {
      id: 'notes',
      label: 'Saved notes',
      icon: <Heart size={18} color="#181818" />,
      onPress: () => navigation.navigate('NotesLibrary'),
    },
  ];

  const secondaryItems: MenuRowItem[] = [
    {
      id: 'notifs',
      label: 'Notifications',
      icon: <Bell size={18} color="#181818" />,
      onPress: () => navigation.navigate('Notifications'),
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: <SlidersHorizontal size={18} color="#181818" />,
      onPress: () => navigation.navigate('Settings'),
    },
    {
      id: 'help',
      label: 'Help and support',
      icon: <HelpCircle size={18} color="#181818" />,
      onPress: () => navigation.navigate('HelpSupport'),
    },
    {
      id: 'logout',
      label: 'Log out',
      icon: <LogOut size={18} color="#181818" />,
      onPress: () => {
        signOut();
        navigation.getParent()?.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      },
    },
  ];

  const renderGroup = (items: MenuRowItem[]) => (
    <View style={styles.menuCard}>
      {items.map((item, idx) => (
        <Pressable
          key={item.id}
          onPress={item.onPress}
          style={[
            styles.menuRow,
            idx < items.length - 1 && styles.menuDivider,
          ]}
        >
          <View style={styles.menuIconBox}>{item.icon}</View>
          <AppText variant="cardTitle" color="#181818" style={styles.menuLabel}>
            {item.label}
          </AppText>
          <ChevronRight size={18} color="#737373" />
        </Pressable>
      ))}
    </View>
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.profileTop}>
          <View style={styles.avatar}>
            <AppText variant="display" color="#181818" style={styles.avatarText}>
              {UI_USER.initials}
            </AppText>
          </View>
          <AppText variant="screenTitle" color="#181818" style={styles.name}>
            {UI_USER.name}
          </AppText>
          <AppText variant="bodySmall" color="#737373">
            {UI_USER.level} · {UI_USER.city}
          </AppText>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {UI_USER.coursesCount}
            </AppText>
            <AppText variant="caption" color="#737373">
              Courses
            </AppText>
          </View>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {UI_USER.quizzesCount}
            </AppText>
            <AppText variant="caption" color="#737373">
              Quizzes
            </AppText>
          </View>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {UI_USER.certificatesCount}
            </AppText>
            <AppText variant="caption" color="#737373">
              Certificates
            </AppText>
          </View>
        </View>

        {renderGroup(primaryItems)}
        {renderGroup(secondaryItems)}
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
    paddingTop: 18,
    paddingBottom: 28,
  },
  profileTop: {
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatarText: {
    fontSize: 26,
  },
  name: {
    fontSize: 22,
    marginBottom: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 16,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
  },
  menuDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  menuIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FDF4D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
  },
});
