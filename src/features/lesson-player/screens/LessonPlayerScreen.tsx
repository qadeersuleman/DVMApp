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
import { ChevronLeft, FileText, Pause, Play } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'LessonPlayer'>;

const LECTURE_ITEMS = [
  { id: 'l1', title: 'Real numbers', meta: '18:40', type: 'doc' as const, playing: false },
  { id: 'l2', title: 'Factorisation', meta: '21:30', type: 'doc' as const, playing: false },
  { id: 'l3', title: 'Quadratic equations', meta: '24:05', type: 'play' as const, playing: true },
  { id: 'l4', title: 'Practice session 1', meta: '32:10', type: 'doc' as const, playing: false },
  { id: 'l5', title: 'Chapter 4 notes (PDF)', meta: '1.2 MB', type: 'pdf' as const, playing: false },
];

export function LessonPlayerScreen({ navigation, route }: Props) {
  const title = route.params?.title || 'Lecture 12: Quadratic equations';
  const subtitle = route.params?.subtitle || 'Sir Ahmed Raza · Chapter 4';
  const durationLabel = route.params?.durationLabel || '24:05';
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<'Lectures' | 'Notes' | 'Q&A'>('Lectures');

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.safe}>
      <StatusBar barStyle="light-content" />

      {/* Video Stage */}
      <View style={styles.playerStage}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          accessibilityLabel="Go back"
        >
          <ChevronLeft size={20} color="#FFFFFF" />
        </Pressable>

        <Pressable
          onPress={() => setIsPlaying(prev => !prev)}
          style={styles.playBtn}
        >
          {isPlaying ? (
            <Pause size={28} color="#181818" fill="#181818" />
          ) : (
            <Play size={28} color="#181818" fill="#181818" />
          )}
        </Pressable>

        <View style={styles.scrubberRow}>
          <AppText variant="caption" color="#FFFFFF">
            12:20
          </AppText>
          <View style={styles.track}>
            <View style={styles.fill} />
          </View>
          <AppText variant="caption" color="#FFFFFF">
            {durationLabel}
          </AppText>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.body}
      >
        <AppText variant="sectionTitle" color="#181818" style={styles.title}>
          {title}
        </AppText>
        <AppText variant="bodySmall" color="#737373" style={styles.subtitle}>
          {subtitle}
        </AppText>

        {/* Tabs */}
        <View style={styles.tabsRow}>
          {(['Lectures', 'Notes', 'Q&A'] as const).map(tab => {
            const active = activeTab === tab;
            return (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={[styles.tabPill, active && styles.tabPillActive]}
              >
                <AppText
                  variant="bodySmall"
                  color={active ? '#FFFFFF' : '#181818'}
                  style={styles.bold}
                >
                  {tab}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {activeTab === 'Lectures' ? (
          <View style={styles.card}>
            {LECTURE_ITEMS.map((item, idx) => (
              <Pressable
                key={item.id}
                onPress={() => {
                  if (item.type === 'pdf') {
                    navigation.navigate('NotesViewer', {
                      title: 'Chapter 4 notes',
                    });
                  }
                }}
                style={[
                  styles.row,
                  idx < LECTURE_ITEMS.length - 1 && styles.rowDivider,
                ]}
              >
                <View style={styles.iconBox}>
                  {item.type === 'play' ? (
                    <Play size={16} color="#181818" />
                  ) : (
                    <FileText size={16} color="#181818" />
                  )}
                </View>
                <View style={styles.rowBody}>
                  <AppText variant="bodyMedium" color="#181818" style={styles.bold}>
                    {item.title}
                  </AppText>
                  <AppText variant="caption" color="#737373">
                    {item.meta}
                  </AppText>
                </View>
                {item.playing ? (
                  <View style={styles.playingPill}>
                    <AppText variant="caption" color="#181818" style={styles.bold}>
                      Playing
                    </AppText>
                  </View>
                ) : null}
              </Pressable>
            ))}
          </View>
        ) : activeTab === 'Notes' ? (
          <Pressable
            onPress={() =>
              navigation.navigate('NotesViewer', { title: 'Chapter 4 notes' })
            }
            style={styles.card}
          >
            <AppText variant="cardTitle" color="#181818">
              Chapter 4 notes (PDF)
            </AppText>
            <AppText variant="caption" color="#737373" style={{ marginTop: 4 }}>
              Tap to open Quadratic equations formula sheet & solved examples (14 pages).
            </AppText>
          </Pressable>
        ) : (
          <View style={styles.card}>
            <AppText variant="cardTitle" color="#181818">
              Teacher Q&A
            </AppText>
            <AppText variant="caption" color="#737373" style={{ marginTop: 4 }}>
              Ask Sir Ahmed Raza a question about this lecture. Responses arrive within 24 hours.
            </AppText>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  playerStage: {
    height: 250,
    backgroundColor: '#0A0A0A',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 32,
  },
  backBtn: {
    position: 'absolute',
    top: 46,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBtn: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 3,
  },
  scrubberRow: {
    position: 'absolute',
    bottom: 14,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  track: {
    flex: 1,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#3A3A3A',
    overflow: 'hidden',
  },
  fill: {
    width: '50%',
    height: '100%',
    backgroundColor: '#F2C52E',
  },
  body: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    marginBottom: 4,
  },
  subtitle: {
    marginBottom: 16,
  },
  tabsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  tabPill: {
    paddingHorizontal: 20,
    height: 36,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillActive: {
    backgroundColor: '#181818',
    borderColor: '#181818',
  },
  bold: {
    fontFamily: 'Manrope-SemiBold',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#FDF4D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBody: {
    flex: 1,
  },
  playingPill: {
    backgroundColor: '#FDF4D0',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
});
