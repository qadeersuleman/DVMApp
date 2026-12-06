import React, { useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Download } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { getNoteById } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'NotesViewer'>;

export function NotesViewerScreen({ navigation, route }: Props) {
  const note = getNoteById(route.params?.noteId);
  const title = route.params?.title || note.title;
  const [page, setPage] = useState(1);
  const totalPages = note.pagesCount || 14;

  const handleOpenDownload = () => {
    if (note.downloadUrl && note.downloadUrl !== '#') {
      Linking.openURL(note.downloadUrl);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title={title}
        onBack={() => navigation.goBack()}
        rightElement={
          <Pressable onPress={handleOpenDownload} hitSlop={10} style={styles.downloadBtn}>
            <Download size={20} color="#181818" />
          </Pressable>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.docCard}>
          <AppText variant="sectionTitle" color="#181818" style={styles.docTitle}>
            {note.title}
          </AppText>
          <AppText variant="caption" color="#737373" style={styles.pageLabel}>
            Page {page} of {totalPages} · {note.size}
          </AppText>

          {note.sindhiTitle ? (
            <View style={styles.formulaBox}>
              <AppText variant="bodyMedium" color="#181818">
                {note.sindhiTitle}
              </AppText>
            </View>
          ) : null}

          <AppText variant="body" color="#181818" style={styles.paragraph}>
            {note.description}
          </AppText>

          <View style={styles.diagramPlaceholder} />

          <AppText variant="body" color="#181818" style={styles.paragraph}>
            Tap the download icon at the top right to open the complete STBB PDF / diagram from Google Drive.
          </AppText>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => setPage(p => Math.max(1, p - 1))}
          style={styles.prevBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Previous
          </AppText>
        </Pressable>
        <Pressable
          onPress={() => setPage(p => Math.min(totalPages, p + 1))}
          style={styles.nextBtn}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Next page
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
  downloadBtn: {
    padding: 6,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  docCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  docTitle: {
    fontSize: 20,
    marginBottom: 4,
  },
  pageLabel: {
    marginBottom: 18,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 16,
  },
  bold: {
    fontFamily: 'Manrope-Bold',
  },
  formulaBox: {
    backgroundColor: '#FDF4D0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 16,
  },
  diagramPlaceholder: {
    height: 124,
    borderRadius: 14,
    backgroundColor: '#EAEAEA',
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
  prevBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
