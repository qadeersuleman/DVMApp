import React, { useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, Search } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { UI_FAQS } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'HelpSupport'>;

export function HelpSupportScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = UI_FAQS.filter(f => {
    const q = search.trim().toLowerCase();
    return !q || f.question.toLowerCase().includes(q);
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Help and support"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.searchBox}>
          <Search size={18} color="#8E8E8E" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search help"
            placeholderTextColor="#8E8E8E"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerBody}>
            <AppText variant="sectionTitle" color="#FFFFFF" style={styles.bannerTitle}>
              Need quick help?
            </AppText>
            <AppText variant="caption" color="#B5B5B5">
              Chat with our team on WhatsApp
            </AppText>
          </View>
          <Pressable
            onPress={() => Linking.openURL('https://wa.me/923001234567')}
            style={styles.chatBtn}
          >
            <AppText variant="bodySmall" color="#181818" style={styles.bold}>
              Chat now
            </AppText>
          </Pressable>
        </View>

        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Common questions
        </AppText>

        <View style={styles.faqCard}>
          {filtered.map((faq, idx) => {
            const open = expandedId === faq.id;
            return (
              <Pressable
                key={faq.id}
                onPress={() => setExpandedId(open ? null : faq.id)}
                style={[
                  styles.faqItem,
                  idx < filtered.length - 1 && styles.divider,
                ]}
              >
                <View style={styles.faqRow}>
                  <AppText variant="cardTitle" color="#181818" style={styles.faqQ}>
                    {faq.question}
                  </AppText>
                  <ChevronRight size={18} color="#737373" />
                </View>
                {open ? (
                  <AppText variant="bodySmall" color="#737373" style={styles.faqA}>
                    {faq.answer}
                  </AppText>
                ) : null}
              </Pressable>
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    height: 48,
    paddingHorizontal: 14,
    marginBottom: 16,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
    color: '#181818',
    paddingVertical: 0,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#181818',
    borderRadius: 20,
    padding: 18,
    marginBottom: 22,
    gap: 12,
  },
  bannerBody: {
    flex: 1,
    gap: 2,
  },
  bannerTitle: {
    fontSize: 18,
  },
  chatBtn: {
    backgroundColor: '#F2C52E',
    borderRadius: 14,
    paddingHorizontal: 18,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bold: {
    fontFamily: 'Manrope-Bold',
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  faqItem: {
    paddingVertical: 16,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  faqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  faqQ: {
    flex: 1,
    fontSize: 15,
    lineHeight: 21,
  },
  faqA: {
    marginTop: 8,
    lineHeight: 20,
  },
});
