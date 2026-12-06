import React, { useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, Search, Star } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { UI_FACULTY } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'FacultyList'>;

export function FacultyListScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');

  const filtered = UI_FACULTY.filter(t => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q)
    );
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Our faculty" onBack={() => navigation.goBack()} />

      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.searchBox}>
            <Search size={18} color="#8E8E8E" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search teachers"
              placeholderTextColor="#8E8E8E"
              style={styles.searchInput}
            />
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              navigation.navigate('FacultyProfile', { facultyId: item.id })
            }
            style={styles.card}
          >
            <View style={styles.avatar}>
              {item.localPhoto ? (
                <Image
                  source={item.localPhoto}
                  style={styles.avatarImg}
                  resizeMode="cover"
                />
              ) : (
                <AppText variant="sectionTitle" color="#181818">
                  {item.initials}
                </AppText>
              )}
            </View>
            <View style={styles.body}>
              <AppText variant="cardTitle" color="#181818">
                {item.name}
              </AppText>
              <AppText variant="caption" color="#737373" style={styles.subject}>
                {item.subject}
              </AppText>
              <View style={styles.metaRow}>
                <Star size={12} color="#737373" fill="#737373" />
                <AppText variant="caption" color="#737373">
                  {' '}
                  {item.rating.toFixed(1)} · {item.coursesCount} courses
                </AppText>
              </View>
            </View>
            <ChevronRight size={18} color="#737373" />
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
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  body: {
    flex: 1,
  },
  subject: {
    marginTop: 2,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
