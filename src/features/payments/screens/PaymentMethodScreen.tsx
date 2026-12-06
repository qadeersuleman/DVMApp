import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Lock } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'PaymentMethod'>;

export function PaymentMethodScreen({ navigation, route }: Props) {
  const totalAmount = route.params?.totalAmount ?? 6300;
  const courseTitles = route.params?.courseTitles ?? [
    'Matric Mathematics',
    'ECAT Complete Prep',
  ];
  const [method, setMethod] = useState<'jazzcash' | 'easypaisa'>('jazzcash');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Payment method" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.totalBanner}>
          <AppText variant="bodyMedium" color="#FFFFFF">
            Total to pay
          </AppText>
          <AppText variant="sectionTitle" color="#F2C52E" style={styles.totalVal}>
            Rs {totalAmount.toLocaleString()}
          </AppText>
        </View>

        <Pressable
          onPress={() => setMethod('jazzcash')}
          style={[
            styles.methodCard,
            method === 'jazzcash' && styles.methodCardActive,
          ]}
        >
          <View style={[styles.brandBox, { backgroundColor: '#D62828' }]}>
            <AppText variant="caption" color="#FFFFFF" style={styles.brandText}>
              JazzCash
            </AppText>
          </View>
          <View style={styles.methodBody}>
            <AppText variant="cardTitle" color="#181818">
              JazzCash
            </AppText>
            <AppText variant="caption" color="#737373">
              Pay from your JazzCash mobile account
            </AppText>
          </View>
          <View
            style={[
              styles.radio,
              method === 'jazzcash' ? styles.radioActive : styles.radioIdle,
            ]}
          />
        </Pressable>

        <Pressable
          onPress={() => setMethod('easypaisa')}
          style={[
            styles.methodCard,
            method === 'easypaisa' && styles.methodCardActive,
          ]}
        >
          <View style={[styles.brandBox, { backgroundColor: '#1FA84F' }]}>
            <AppText variant="caption" color="#FFFFFF" style={styles.brandText}>
              EasyPaisa
            </AppText>
          </View>
          <View style={styles.methodBody}>
            <AppText variant="cardTitle" color="#181818">
              EasyPaisa
            </AppText>
            <AppText variant="caption" color="#737373">
              Pay from your EasyPaisa mobile account
            </AppText>
          </View>
          <View
            style={[
              styles.radio,
              method === 'easypaisa' ? styles.radioActive : styles.radioIdle,
            ]}
          />
        </Pressable>

        <View style={styles.secureRow}>
          <Lock size={14} color="#737373" />
          <AppText variant="caption" color="#737373">
            Payments are secure and encrypted.
          </AppText>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() =>
            navigation.navigate('PaymentConfirm', {
              method,
              totalAmount,
              courseTitles,
            })
          }
          style={styles.payBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Pay with {method === 'jazzcash' ? 'JazzCash' : 'EasyPaisa'}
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
  totalBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#181818',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 18,
  },
  totalVal: {
    fontSize: 22,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 14,
    gap: 14,
  },
  methodCardActive: {
    backgroundColor: '#FDF4D0',
    borderColor: '#F2C52E',
    borderWidth: 1.5,
  },
  brandBox: {
    width: 56,
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontFamily: 'Manrope-Bold',
    fontSize: 11,
  },
  methodBody: {
    flex: 1,
    gap: 2,
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  radioActive: {
    backgroundColor: '#F2C52E',
  },
  radioIdle: {
    borderWidth: 2,
    borderColor: '#F2C52E',
    backgroundColor: 'transparent',
  },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  payBtn: {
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
