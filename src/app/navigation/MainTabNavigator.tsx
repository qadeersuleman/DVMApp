import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Home,
  UserRound,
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
  color: string,
  size: number,
) {
  switch (routeName) {
    case 'HomeTab':
      return <Home size={size} color={color} />;
    case 'LearnTab':
      return <BookOpen size={size} color={color} />;
    case 'PracticeTab':
      return <ClipboardCheck size={size} color={color} />;
    case 'ProgressTab':
      return <BarChart3 size={size} color={color} />;
    case 'ProfileTab':
      return <UserRound size={size} color={color} />;
  }
}

export function MainTabNavigator() {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primaryDeep,
        tabBarInactiveTintColor: theme.colors.muted,
        tabBarIcon: ({ color, size }) => renderTabIcon(route.name, color, size),
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: 64,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontFamily: theme.fontFamily.semiBold,
          fontSize: 11,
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
        options={{ title: 'Learn' }}
      />
      <Tab.Screen
        name="PracticeTab"
        component={PracticeScreen}
        options={{ title: 'Practice' }}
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
