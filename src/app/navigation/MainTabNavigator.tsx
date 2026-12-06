import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  BarChart2,
  BookOpen,
  CheckCircle2,
  Home,
  User,
} from 'lucide-react-native';
import { useTheme } from '../providers/ThemeProvider';
import { HomeScreen } from '../../features/home/screens/HomeScreen';
import { LearnScreen } from '../../features/catalog/screens/LearnScreen';
import { PracticeScreen } from '../../features/practice/screens/PracticeScreen';
import { ProgressScreen } from '../../features/learning/screens/ProgressScreen';
import { ProfileScreen } from '../../features/profile/screens/ProfileScreen';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

function renderTabIcon(
  routeName: keyof MainTabParamList,
  focused: boolean,
  activeBg: string,
  activeColor: string,
  inactiveColor: string,
) {
  const color = focused ? activeColor : inactiveColor;
  const size = 20;

  let icon: React.ReactNode;
  switch (routeName) {
    case 'HomeTab':
      icon = <Home size={size} color={color} strokeWidth={2} />;
      break;
    case 'LearnTab':
      icon = <BookOpen size={size} color={color} strokeWidth={2} />;
      break;
    case 'PracticeTab':
      icon = <CheckCircle2 size={size} color={color} strokeWidth={2} />;
      break;
    case 'ProgressTab':
      icon = <BarChart2 size={size} color={color} strokeWidth={2} />;
      break;
    case 'ProfileTab':
      icon = <User size={size} color={color} strokeWidth={2} />;
      break;
  }

  return (
    <View
      style={[
        styles.iconPill,
        focused ? { backgroundColor: activeBg } : undefined,
      ]}
    >
      {icon}
    </View>
  );
}

export function MainTabNavigator() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.text,
        tabBarInactiveTintColor: theme.colors.muted,
        tabBarIcon: ({ focused }) =>
          renderTabIcon(
            route.name,
            focused,
            theme.colors.primary,
            '#181818',
            theme.colors.muted,
          ),
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 68,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontFamily: theme.fontFamily.semiBold,
          fontSize: 11,
          marginTop: 2,
        },
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="LearnTab"
        component={LearnScreen}
        options={{ title: 'Courses' }}
      />
      <Tab.Screen
        name="PracticeTab"
        component={PracticeScreen}
        options={{ title: 'Quizzes' }}
      />
      <Tab.Screen
        name="ProgressTab"
        component={ProgressScreen}
        options={{ title: 'Progress' }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  iconPill: {
    width: 42,
    height: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
