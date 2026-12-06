import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '../../features/onboarding/screens/SplashScreen';
import { OnboardingScreen } from '../../features/onboarding/screens/OnboardingScreen';
import { WelcomeScreen } from '../../features/auth/screens/WelcomeScreen';
import { LoginScreen } from '../../features/auth/screens/LoginScreen';
import { RegisterScreen } from '../../features/auth/screens/RegisterScreen';
import { OtpVerificationScreen } from '../../features/auth/screens/OtpVerificationScreen';
import { CourseDetailScreen } from '../../features/course-details/screens/CourseDetailScreen';
import { LessonPlayerScreen } from '../../features/lesson-player/screens/LessonPlayerScreen';
import { FacultyListScreen } from '../../features/faculty/screens/FacultyListScreen';
import { FacultyProfileScreen } from '../../features/faculty/screens/FacultyProfileScreen';
import { NotesLibraryScreen } from '../../features/notes/screens/NotesLibraryScreen';
import { NotesViewerScreen } from '../../features/notes/screens/NotesViewerScreen';
import { QuizRunnerScreen } from '../../features/practice/screens/QuizRunnerScreen';
import { QuizResultScreen } from '../../features/practice/screens/QuizResultScreen';
import { CourseProgressScreen } from '../../features/learning/screens/CourseProgressScreen';
import { StreakAttendanceScreen } from '../../features/learning/screens/StreakAttendanceScreen';
import { CertificatesScreen } from '../../features/learning/screens/CertificatesScreen';
import { CheckoutScreen } from '../../features/payments/screens/CheckoutScreen';
import { PaymentMethodScreen } from '../../features/payments/screens/PaymentMethodScreen';
import { PaymentConfirmScreen } from '../../features/payments/screens/PaymentConfirmScreen';
import { PaymentSuccessScreen } from '../../features/payments/screens/PaymentSuccessScreen';
import { PaymentHistoryScreen } from '../../features/payments/screens/PaymentHistoryScreen';
import { EditProfileScreen } from '../../features/profile/screens/EditProfileScreen';
import { SettingsScreen } from '../../features/profile/screens/SettingsScreen';
import { NotificationsScreen } from '../../features/profile/screens/NotificationsScreen';
import { HelpSupportScreen } from '../../features/profile/screens/HelpSupportScreen';
import { MainTabNavigator } from './MainTabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'fade_from_bottom',
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="OtpVerification" component={OtpVerificationScreen} />
        <Stack.Screen name="MainTabs" component={MainTabNavigator} />
        <Stack.Screen name="CourseDetail" component={CourseDetailScreen} />
        <Stack.Screen name="LessonPlayer" component={LessonPlayerScreen} />
        <Stack.Screen name="FacultyList" component={FacultyListScreen} />
        <Stack.Screen name="FacultyProfile" component={FacultyProfileScreen} />
        <Stack.Screen name="NotesLibrary" component={NotesLibraryScreen} />
        <Stack.Screen name="NotesViewer" component={NotesViewerScreen} />
        <Stack.Screen name="QuizRunner" component={QuizRunnerScreen} />
        <Stack.Screen name="QuizResult" component={QuizResultScreen} />
        <Stack.Screen name="CourseProgress" component={CourseProgressScreen} />
        <Stack.Screen name="StreakAttendance" component={StreakAttendanceScreen} />
        <Stack.Screen name="Certificates" component={CertificatesScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} />
        <Stack.Screen name="PaymentConfirm" component={PaymentConfirmScreen} />
        <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
        <Stack.Screen name="PaymentHistory" component={PaymentHistoryScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
