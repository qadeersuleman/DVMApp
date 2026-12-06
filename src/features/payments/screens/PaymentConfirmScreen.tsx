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
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { submitEnrollmentToSupabase } from '../../../core/api/dreamAcademyApi';
import { UI_USER } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'PaymentConfirm'>;

export function PaymentConfirmScreen({ navigation, route }: Props) {
  const method = route.params?.method ?? 'jazzcash';
  const totalAmount = route.params?.totalAmount ?? 6300;
  const courseTitles = route.params?.courseTitles ?? [
    'Matric Mathematics',
    'ECAT Complete Prep',
  ];
  const isJazz = method === 'jazzcash';
  const brandLabel = isJazz ? 'JazzCash' : 'EasyPaisa';
  const [phone, setPhone] = useState('0300 1234567');
  const [mpin, setMpin] = useState(['1', '2', '3', '']);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title={`${brandLabel} payment`}
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.summaryCard}>
          <View
            style={[
              styles.brandBox,
              { backgroundColor: isJazz ? '#D62828' : '#1FA84F' },
            ]}
          >
            <AppText variant="caption" color="#FFFFFF" style={styles.bold}>
              {isJazz ? 'Jazz' : 'Easy'}
            </AppText>
          </View>
          <View style={styles.summaryBody}>
            <AppText variant="cardTitle" color="#181818">
              {brandLabel}
            </AppText>
            <AppText variant="caption" color="#737373">
              Rs {totalAmount.toLocaleString()} · Dreams Virtual Academy
            </AppText>
          </View>
        </View>

        <AppText variant="bodySmall" color="#737373" style={styles.label}>
          {brandLabel} mobile number
        </AppText>
        <View style={styles.inputBox}>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        <AppText variant="bodySmall" color="#737373" style={styles.label}>
          Enter 4-digit MPIN
        </AppText>
        <View style={styles.mpinRow}>
          {mpin.map((val, idx) => {
            const isActive = idx === 3 && !val;
            return (
              <Pressable
                key={idx}
                onPress={() => {
                  const next = [...mpin];
                  next[idx] = next[idx] ? '' : '4';
                  setMpin(next);
                }}
                style={[
                  styles.mpinBox,
                  isActive ? styles.mpinActive : styles.mpinIdle,
                ]}
              >
                {val ? <View style={styles.dot} /> : null}
              </Pressable>
            );
          })}
        </View>

        <AppText variant="bodySmall" color="#737373" style={styles.helper}>
          You will also get an approval prompt on your phone. Approve it to finish the payment.
        </AppText>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => {
            submitEnrollmentToSupabase({
              dvm_name: UI_USER.name,
              dvm_phone: phone,
              dvm_district: UI_USER.city,
              dvm_course_id: courseTitles[0] || 'sts-jst-prep',
              dvm_course_title: courseTitles.join(', '),
              dvm_price: `Rs ${totalAmount.toLocaleString()}`,
              dvm_instructor: 'Sir Dilshad Murtaza',
            });
            navigation.replace('PaymentSuccess', {
              method,
              totalAmount,
              transactionId: isJazz ? 'JC8274915530' : 'EP9102847712',
              dateLabel: '07 Dec 2026, 10:42 AM',
              courseCount: courseTitles.length,
            });
          }}
          style={styles.confirmBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Confirm Rs {totalAmount.toLocaleString()}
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
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    gap: 14,
    marginBottom: 22,
  },
  brandBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryBody: {
    flex: 1,
    gap: 2,
  },
  label: {
    marginBottom: 8,
  },
  inputBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    height: 54,
    paddingHorizontal: 16,
    justifyContent: 'center',
    marginBottom: 20,
  },
  input: {
    fontFamily: 'Manrope-SemiBold',
    fontSize: 15,
    color: '#181818',
    paddingVertical: 0,
  },
  mpinRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18,
  },
  mpinBox: {
    flex: 1,
    height: 70,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mpinIdle: {
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  mpinActive: {
    borderWidth: 2,
    borderColor: '#F2C52E',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#181818',
  },
  helper: {
    lineHeight: 20,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  confirmBtn: {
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
