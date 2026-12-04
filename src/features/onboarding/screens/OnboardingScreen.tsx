import React, { useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BookOpen, ClipboardCheck, GraduationCap } from 'lucide-react-native';
import { AppScreen } from '../../../components/layout/AppScreen';
import { AppButton } from '../../../components/ui/AppButton';
import { AppText } from '../../../components/ui/AppText';
import { useTheme } from '../../../app/providers/ThemeProvider';
import type { RootStackParamList } from '../../../app/navigation/types';
import { useAppStore } from '../../../core/state/appStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

interface Slide {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: 'book' | 'cap' | 'quiz';
}

const SLIDES: Slide[] = [
  {
    id: 'slide-1',
    badge: 'Sindhi & English',
    title: 'Learn Science Clearly',
    description:
      'STBB-aligned Physics, Chemistry, Biology, Mathematics, and English designed for mobile study.',
    icon: 'book',
  },
  {
    id: 'slide-2',
    badge: 'Exam Focused',
    title: 'Prepare for STS, JST & PST',
    description:
      'Structured online batches, pedagogy fundamentals, and topic-by-topic guidance for Sindh competitive tests.',
    icon: 'cap',
  },
  {
    id: 'slide-3',
    badge: 'Guest Ready',
    title: 'Videos, Notes & Daily Quizzes',
    description:
      'Explore public lectures, revision notes, and daily MCQs right away as a Guest—no account needed to start.',
    icon: 'quiz',
  },
];

export function OnboardingScreen({ navigation }: Props) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const completeOnboarding = useAppStore(state => state.completeOnboarding);
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef<FlatList<Slide>>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: Array<{ index?: number | null }> }) => {
      const idx = viewableItems[0]?.index;
      if (typeof idx === 'number') {
        setActiveIndex(idx);
      }
    },
  ).current;

  const finishOnboarding = () => {
    completeOnboarding();
    navigation.replace('Welcome');
  };

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({
        index: activeIndex + 1,
        animated: true,
      });
    } else {
      finishOnboarding();
    }
  };

  const renderIcon = (kind: Slide['icon']) => {
    const color = theme.colors.primary;
    switch (kind) {
      case 'book':
        return <BookOpen size={44} color={color} />;
      case 'cap':
        return <GraduationCap size={44} color={color} />;
      case 'quiz':
        return <ClipboardCheck size={44} color={color} />;
    }
  };

  return (
    <AppScreen padded={false}>
      <View style={styles.topBar}>
        <AppText variant="label" color={theme.colors.primaryDeep}>
          DREAMS VIRTUAL ACADEMY
        </AppText>
        <Pressable
          onPress={finishOnboarding}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Skip onboarding"
          style={styles.skipBtn}
        >
          <AppText variant="bodyMedium" muted>
            Skip
          </AppText>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View
              style={[
                styles.heroBox,
                {
                  backgroundColor: theme.colors.brandBlack,
                  borderColor: theme.colors.primary,
                  borderRadius: theme.radius.lg,
                },
              ]}
            >
              <View
                style={[
                  styles.iconRing,
                  { backgroundColor: theme.colors.brandCharcoal },
                ]}
              >
                {renderIcon(item.icon)}
              </View>
              <View
                style={[
                  styles.badgePill,
                  {
                    backgroundColor: theme.colors.brandCharcoal,
                    borderRadius: theme.radius.pill,
                  },
                ]}
              >
                <AppText variant="caption" color={theme.colors.primary}>
                  {item.badge}
                </AppText>
              </View>
            </View>

            <AppText variant="screenTitle" align="center" style={styles.title}>
              {item.title}
            </AppText>
            <AppText
              variant="body"
              muted
              align="center"
              style={styles.description}
            >
              {item.description}
            </AppText>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <View
                key={slide.id}
                style={[
                  styles.dot,
                  {
                    width: active ? 24 : 8,
                    backgroundColor: active
                      ? theme.colors.primary
                      : theme.colors.border,
                  },
                ]}
              />
            );
          })}
        </View>

        <AppButton
          label={
            activeIndex === SLIDES.length - 1 ? 'Get Started' : 'Continue'
          }
          onPress={handleNext}
          variant="primary"
          fullWidth
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  skipBtn: {
    minHeight: 40,
    minWidth: 48,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  slide: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroBox: {
    width: '100%',
    maxWidth: 320,
    paddingVertical: 38,
    paddingHorizontal: 24,
    borderWidth: 1.5,
    alignItems: 'center',
    marginBottom: 28,
  },
  iconRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  badgePill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  title: {
    marginBottom: 10,
  },
  description: {
    maxWidth: 320,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 28,
    paddingTop: 12,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});
