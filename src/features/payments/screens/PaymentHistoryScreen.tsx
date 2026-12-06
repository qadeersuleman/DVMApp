import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { UI_PAYMENTS } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'PaymentHistory'>;

export function PaymentHistoryScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Payment history"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.card}>
          {UI_PAYMENTS.map((item, idx) => {
            const isJazz = item.method === 'JazzCash';
            return (
              <View
                key={item.id}
                style={[
                  styles.row,
                  idx < UI_PAYMENTS.length - 1 && styles.divider,
                ]}
              >
                <View
                  style={[
                    styles.badgeBox,
                    { backgroundColor: isJazz ? '#D62828' : '#1FA84F' },
                  ]}
                >
                  <AppText variant="caption" color="#FFFFFF" style={styles.bold}>
                    {isJazz ? 'Jazz' : 'Easy'}
                  </AppText>
                </View>

                <View style={styles.body}>
                  <AppText variant="cardTitle" color="#181818" numberOfLines={1}>
                    {item.title}
                  </AppText>
                  <AppText variant="caption" color="#737373">
                    {item.dateLabel} · {item.method}
                  </AppText>
                </View>

                <View style={styles.rightCol}>
                  <AppText variant="cardTitle" color="#181818">
                    {item.amountLabel}
                  </AppText>
                  <AppText variant="caption" color="#16865B" style={styles.paidText}>
                    {item.status}
                  </AppText>
                </View>
              </View>
            );
          })}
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
  badgeBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bold: {
    fontFamily: 'Manrope-Bold',
  },
  body: {
    flex: 1,
    gap: 2,
  },
  rightCol: {
    alignItems: 'flex-end',
    gap: 2,
  },
  paidText: {
    fontFamily: 'Manrope-SemiBold',
  },
});
