import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Award,
  Check,
  CheckCircle2,
  FileText,
  Play,
} from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { UI_NOTIFICATIONS } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Notifications'>;

export function NotificationsScreen({ navigation }: Props) {
  const renderIcon = (kind: (typeof UI_NOTIFICATIONS)[number]['icon']) => {
    switch (kind) {
      case 'quiz':
        return <CheckCircle2 size={18} color="#181818" />;
      case 'payment':
        return <Check size={18} color="#181818" />;
      case 'video':
        return <Play size={18} color="#181818" />;
      case 'certificate':
        return <Award size={18} color="#181818" />;
      case 'notes':
        return <FileText size={18} color="#181818" />;
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Notifications"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.card}>
          {UI_NOTIFICATIONS.map((item, idx) => (
            <View
              key={item.id}
              style={[
                styles.row,
                idx < UI_NOTIFICATIONS.length - 1 && styles.divider,
              ]}
            >
              <View
                style={[
                  styles.iconBox,
                  item.unread ? styles.iconBoxUnread : styles.iconBoxRead,
                ]}
              >
                {renderIcon(item.icon)}
              </View>

              <View style={styles.body}>
                <AppText variant="cardTitle" color="#181818">
                  {item.title}
                </AppText>
                <AppText variant="caption" color="#737373">
                  {item.subtitle}
                </AppText>
              </View>

              {item.unread ? <View style={styles.unreadDot} /> : null}
            </View>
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBoxUnread: {
    backgroundColor: '#FDF4D0',
  },
  iconBoxRead: {
    backgroundColor: '#F3F4F6',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F2C52E',
  },
});
