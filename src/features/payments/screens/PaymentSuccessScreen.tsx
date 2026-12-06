import React from 'react';
import {
  Pressable,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Check } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'PaymentSuccess'>;

export function PaymentSuccessScreen({ navigation, route }: Props) {
  const method = route.params?.method === 'easypaisa' ? 'EasyPaisa' : 'JazzCash';
  const totalAmount = route.params?.totalAmount ?? 6300;
  const transactionId = route.params?.transactionId ?? 'JC8274915530';
  const dateLabel = route.params?.dateLabel ?? '07 Dec 2026, 10:42 AM';
  const courseCount = route.params?.courseCount ?? 2;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.body}>
        <View style={styles.outerRing}>
          <View style={styles.innerCircle}>
            <Check size={48} color="#181818" strokeWidth={3.2} />
          </View>
        </View>

        <AppText variant="display" color="#181818" align="center" style={styles.title}>
          Payment successful
        </AppText>
        <AppText variant="bodySmall" color="#737373" align="center" style={styles.sub}>
          You are enrolled in {courseCount} courses.
        </AppText>

        <View style={styles.receiptCard}>
          <View style={styles.row}>
            <AppText variant="bodySmall" color="#737373">
              Amount
            </AppText>
            <AppText variant="cardTitle" color="#181818">
              Rs {totalAmount.toLocaleString()}
            </AppText>
          </View>
          <View style={styles.row}>
            <AppText variant="bodySmall" color="#737373">
              Method
            </AppText>
            <AppText variant="cardTitle" color="#181818">
              {method}
            </AppText>
          </View>
          <View style={styles.row}>
            <AppText variant="bodySmall" color="#737373">
              Transaction ID
            </AppText>
            <AppText variant="cardTitle" color="#181818">
              {transactionId}
            </AppText>
          </View>
          <View style={[styles.row, { marginBottom: 0 }]}>
            <AppText variant="bodySmall" color="#737373">
              Date
            </AppText>
            <AppText variant="cardTitle" color="#181818">
              {dateLabel}
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <Pressable
          onPress={() => navigation.navigate('PaymentHistory')}
          style={styles.outlineBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Download receipt
          </AppText>
        </Pressable>
        <Pressable
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [{ name: 'MainTabs', params: { screen: 'HomeTab' } }],
            })
          }
          style={styles.primaryBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Start learning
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
  body: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 52,
    alignItems: 'center',
  },
  outerRing: {
    width: 146,
    height: 146,
    borderRadius: 73,
    backgroundColor: '#FDF4D0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  innerCircle: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    marginBottom: 6,
  },
  sub: {
    marginBottom: 26,
  },
  receiptCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  footer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  outlineBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bold: {
    fontFamily: 'Manrope-Bold',
  },
});
