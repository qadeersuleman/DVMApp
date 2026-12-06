import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Award, Download } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { UI_USER } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Certificates'>;

const CERTIFICATES = [
  {
    id: 'cert-1',
    courseTitle: 'English Spoken Course',
    issuedDate: 'Issued 12 Nov 2026',
  },
  {
    id: 'cert-2',
    courseTitle: 'Computer Basics',
    issuedDate: 'Issued 03 Sep 2026',
  },
];

export function CertificatesScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Certificates" onBack={() => navigation.goBack()} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {CERTIFICATES.map(cert => (
          <View key={cert.id} style={styles.outerCard}>
            <View style={styles.certBanner}>
              <View style={styles.crest}>
                <Award size={20} color="#F2C52E" />
              </View>
              <AppText variant="label" color="#F2C52E" style={styles.certHeading}>
                CERTIFICATE OF COMPLETION
              </AppText>
              <AppText variant="caption" color="#B5B5B5" style={styles.studentName}>
                {UI_USER.name}
              </AppText>
              <AppText variant="cardTitle" color="#FFFFFF">
                {cert.courseTitle}
              </AppText>
            </View>

            <View style={styles.footerRow}>
              <View>
                <AppText variant="cardTitle" color="#181818">
                  {cert.courseTitle}
                </AppText>
                <AppText variant="caption" color="#737373">
                  {cert.issuedDate}
                </AppText>
              </View>
              <Pressable style={styles.downloadCircle} hitSlop={8}>
                <Download size={18} color="#F2C52E" />
              </Pressable>
            </View>
          </View>
        ))}

        <View style={styles.hintCard}>
          <AppText variant="bodySmall" color="#737373" align="center">
            Finish Matric Mathematics to earn your next certificate.
          </AppText>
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
  outerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 16,
  },
  certBanner: {
    backgroundColor: '#181818',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#F2C52E',
    paddingVertical: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  crest: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#262626',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  certHeading: {
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  studentName: {
    marginBottom: 4,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  downloadCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#181818',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hintCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
});
