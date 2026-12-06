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
import { Star } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { CourseThumbnail } from '../../../components/ui/CourseThumbnail';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { UI_COURSES } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

export function CheckoutScreen({ navigation }: Props) {
  const [promo, setPromo] = useState('');
  const [discountApplied, setDiscountApplied] = useState(true);

  const cartCourses = [UI_COURSES[0]!, UI_COURSES[3]!];
  const subtotal = cartCourses.reduce((acc, c) => acc + c.price, 0);
  const discount = discountApplied ? 700 : 0;
  const total = subtotal - discount;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Checkout" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Order summary
        </AppText>

        {cartCourses.map(course => (
          <View key={course.id} style={styles.courseCard}>
            <CourseThumbnail
              letter={course.letter}
              color={course.thumbColor}
              textColor={course.thumbTextColor}
              imageUrl={course.imageUrl}
              size={84}
              borderRadius={16}
            />
            <View style={styles.courseBody}>
              <View style={styles.badge}>
                <AppText variant="caption" color="#181818" style={styles.badgeText}>
                  Video + Notes
                </AppText>
              </View>
              <AppText variant="cardTitle" color="#181818">
                {course.title}
              </AppText>
              <AppText variant="caption" color="#737373" style={styles.teacher}>
                {course.teacherName}
              </AppText>
              <View style={styles.courseFooter}>
                <AppText variant="cardTitle" color="#181818">
                  {course.priceLabel}
                </AppText>
                <View style={styles.ratingRow}>
                  <Star size={13} color="#F2C52E" fill="#F2C52E" />
                  <AppText variant="caption" color="#737373">
                    {course.rating.toFixed(1)}
                  </AppText>
                </View>
              </View>
            </View>
          </View>
        ))}

        {/* Promo Code */}
        <View style={styles.promoBox}>
          <TextInput
            value={promo}
            onChangeText={setPromo}
            placeholder="Promo code"
            placeholderTextColor="#8E8E8E"
            style={styles.promoInput}
          />
          <Pressable
            onPress={() => setDiscountApplied(true)}
            style={styles.applyBtn}
          >
            <AppText variant="caption" color="#FFFFFF" style={styles.applyText}>
              Apply
            </AppText>
          </Pressable>
        </View>

        {/* Breakdown */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <AppText variant="bodySmall" color="#737373">
              Subtotal
            </AppText>
            <AppText variant="cardTitle" color="#181818">
              Rs {subtotal.toLocaleString()}
            </AppText>
          </View>
          <View style={styles.summaryRow}>
            <AppText variant="bodySmall" color="#737373">
              Discount
            </AppText>
            <AppText variant="cardTitle" color="#181818">
              − Rs {discount.toLocaleString()}
            </AppText>
          </View>
          <View style={[styles.summaryRow, { marginBottom: 0 }]}>
            <AppText variant="bodySmall" color="#737373">
              Total
            </AppText>
            <AppText variant="sectionTitle" color="#181818">
              Rs {total.toLocaleString()}
            </AppText>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() =>
            navigation.navigate('PaymentMethod', {
              totalAmount: total,
              courseTitles: cartCourses.map(c => c.title),
            })
          }
          style={styles.continueBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Continue to payment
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
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  courseCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    gap: 14,
    alignItems: 'center',
  },
  courseBody: {
    flex: 1,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FDF4D0',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginBottom: 6,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: 'Manrope-SemiBold',
  },
  teacher: {
    marginTop: 2,
    marginBottom: 6,
  },
  courseFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  promoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    paddingLeft: 16,
    paddingRight: 10,
    height: 54,
    marginTop: 4,
    marginBottom: 16,
  },
  promoInput: {
    flex: 1,
    fontFamily: 'Manrope-Regular',
    fontSize: 15,
    color: '#181818',
    paddingVertical: 0,
  },
  applyBtn: {
    backgroundColor: '#181818',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  applyText: {
    fontFamily: 'Manrope-SemiBold',
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  continueBtn: {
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
