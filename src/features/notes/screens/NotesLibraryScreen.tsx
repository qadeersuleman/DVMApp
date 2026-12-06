import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Download, FileText, Search } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { UI_NOTES } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'NotesLibrary'>;

const NOTE_FILTERS = ['All', 'Biology', 'STS / JST', 'Physics', 'Chemistry'];

export function NotesLibraryScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = UI_NOTES.filter(note => {
    const matchesCat = filter === 'All' || note.subject === filter;
    const q = search.trim().toLowerCase();
    const matchesQ =
      !q ||
      note.title.toLowerCase().includes(q) ||
      note.subject.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Notes" onBack={() => navigation.goBack()} />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.searchBox}>
              <Search size={18} color="#8E8E8E" />
              <TextInput
                value={search}
                onChangeText={setSearch}
                placeholder="Search notes"
                placeholderTextColor="#8E8E8E"
                style={styles.searchInput}
              />
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.catRow}
            >
              {NOTE_FILTERS.map(cat => {
                const active = filter === cat;
                return (
                  <Pressable
                    key={cat}
                    onPress={() => setFilter(cat)}
                    style={[styles.catPill, active && styles.catPillActive]}
                  >
                    <AppText
                      variant="bodySmall"
                      color={active ? '#FFFFFF' : '#181818'}
                      style={styles.catText}
                    >
                      {cat}
                    </AppText>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate('NotesViewer', {
                noteId: item.id,
                title: item.title,
                subject: item.subject,
              })
            }
            style={styles.card}
          >
            <View style={styles.iconBox}>
              <FileText size={20} color="#F2C52E" />
            </View>
            <View style={styles.body}>
              <AppText variant="cardTitle" color="#181818" numberOfLines={1}>
                {item.title}
              </AppText>
              <AppText variant="caption" color="#737373" style={styles.meta}>
                {item.subject} · {item.format} · {item.size}
              </AppText>
            </View>
            <Download size={18} color="#181818" />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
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
    marginBottom: 14,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Manrope-Regular',
    fontSize: 14,
    color: '#181818',
    paddingVertical: 0,
  },
  catRow: {
    gap: 10,
    paddingBottom: 16,
  },
  catPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 16,
    paddingHorizontal: 18,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catPillActive: {
    backgroundColor: '#181818',
    borderColor: '#181818',
  },
  catText: {
    fontFamily: 'Manrope-SemiBold',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    gap: 14,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#181818',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
  },
  meta: {
    marginTop: 2,
  },
});
