import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BarChart2, BookOpen, CheckCircle2 } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import type { RootStackParamList } from '../../../app/navigation/types';
import { useAppStore } from '../../../core/state/appStore';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

interface Slide {
  id: string;
  title: string;
  description: string;
  icon: 'book' | 'check' | 'chart';
}

const SLIDES: Slide[] = [
  {
    id: 'slide-1',
    title: 'Learn from the best\nteachers',
    description:
      'Video lectures from experienced faculty for Matric, FSc, ECAT and more.',
    icon: 'book',
  },
  {
    id: 'slide-2',
    title: 'Notes and quizzes in one\nplace',
    description:
      'Download notes, practice with timed quizzes and see your mistakes.',
    icon: 'check',
  },
  {
    id: 'slide-3',
    title: 'Track every step',
    description:
      'See your progress, streaks and certificates as you grow.',
    icon: 'chart',
  },
];

export function OnboardingScreen({ navigation }: Props) {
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
    navigation.replace('Login');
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
    switch (kind) {
      case 'book':
        return <BookOpen size={68} color="#181818" strokeWidth={2.6} />;
      case 'check':
        return <CheckCircle2 size={72} color="#181818" strokeWidth={2.6} />;
      case 'chart':
        return <BarChart2 size={72} color="#181818" strokeWidth={2.8} />;
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.topBar}>
        <View style={styles.brandMarkCrop}>
          <Image
            source={require('../../../assets/images/dreams-logo.png')}
            style={styles.brandMarkImg}
            resizeMode="contain"
          />
        </View>
        <Pressable
          onPress={finishOnboarding}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel="Skip onboarding"
          style={styles.skipBtn}
        >
          <AppText variant="bodyMedium" color="#6E6E6E">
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
            <View style={styles.illustrationWrap}>
              <View style={styles.outerRing}>
                <View style={styles.innerCircle}>{renderIcon(item.icon)}</View>
              </View>
            </View>

            <View style={styles.copyWrap}>
              <AppText variant="display" color="#181818" style={styles.title}>
                {item.title}
              </AppText>
              <AppText variant="body" color="#6E6E6E" style={styles.description}>
                {item.description}
              </AppText>
            </View>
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
                  active ? styles.dotActive : styles.dotInactive,
                ]}
              />
            );
          })}
        </View>

        <Pressable
          onPress={handleNext}
          style={({ pressed }) => [
            styles.nextBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.nextBtnText}>
            {activeIndex === SLIDES.length - 1 ? 'Get started' : 'Next'}
          </AppText>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 8,
  },
  brandMarkCrop: {
    width: 38,
    height: 36,
    overflow: 'hidden',
  },
  brandMarkImg: {
    width: 132,
    height: 36,
  },
  skipBtn: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  slide: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  illustrationWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  outerRing: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#FDF4D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerCircle: {
    width: 232,
    height: 232,
    borderRadius: 116,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  copyWrap: {
    paddingHorizontal: 2,
  },
  title: {
    fontSize: 28,
    lineHeight: 35,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 34,
    paddingTop: 12,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    width: 26,
    backgroundColor: '#F2C52E',
  },
  dotInactive: {
    width: 8,
    backgroundColor: '#D4D4D4',
  },
  nextBtn: {
    backgroundColor: '#F2C52E',
    borderRadius: 16,
    height: 52,
    minWidth: 148,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtnText: {
    fontSize: 16,
  },
});
