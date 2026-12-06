import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Lock,
  Play,
  Star,
} from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { getCourseById, getFacultyById } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'CourseDetail'>;

export function CourseDetailScreen({ navigation, route }: Props) {
  const course = getCourseById(route.params?.courseId);
  const teacher = getFacultyById(course.teacherId);
  const [activeTab, setActiveTab] = useState<'Curriculum' | 'Details' | 'Reviews'>(
    'Curriculum',
  );

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.safe}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Dark Hero Preview */}
        <View style={styles.hero}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backBtn}
            accessibilityLabel="Go back"
          >
            <ChevronLeft size={20} color="#181818" strokeWidth={2.2} />
          </Pressable>

          <Pressable
            onPress={() =>
              navigation.navigate('LessonPlayer', {
                courseId: course.id,
                title: `Lecture 12: ${course.chapters[2]?.title.replace(/^\d+\.\s*/, '') || 'Overview'}`,
                subtitle: `${course.teacherName} · Chapter 4`,
                durationLabel: '24:05',
              })
            }
            style={styles.playCircle}
          >
            <Play size={28} color="#181818" fill="#181818" />
          </Pressable>
        </View>

        {/* Rounded Sheet */}
        <View style={styles.sheet}>
          <View style={styles.badge}>
            <AppText variant="caption" color="#181818" style={styles.badgeText}>
              {course.badge}
            </AppText>
          </View>

          <AppText variant="screenTitle" color="#181818" style={styles.title}>
            {course.fullTitle}
          </AppText>

          <View style={styles.metaRow}>
            <View style={styles.ratingRow}>
              <Star size={14} color="#F2C52E" fill="#F2C52E" />
              <AppText variant="bodySmall" color="#737373">
                {' '}
                {course.rating.toFixed(1)} ({course.reviewsCount})
              </AppText>
            </View>
            <AppText variant="bodySmall" color="#737373">
              {course.lecturesCount} lectures
            </AppText>
            <AppText variant="bodySmall" color="#737373">
              {course.hoursLabel}
            </AppText>
          </View>

          {/* Teacher Card */}
          <Pressable
            onPress={() =>
              navigation.navigate('FacultyProfile', { facultyId: teacher.id })
            }
            style={styles.teacherCard}
          >
            <View style={styles.teacherAvatar}>
              {teacher.localPhoto ? (
                <Image
                  source={teacher.localPhoto}
                  style={styles.teacherAvatarImg}
                  resizeMode="cover"
                />
              ) : (
                <AppText variant="cardTitle" color="#181818" style={styles.bold}>
                  {teacher.initials}
                </AppText>
              )}
            </View>
            <View style={styles.teacherInfo}>
              <AppText variant="cardTitle" color="#181818">
                {course.teacherName}
              </AppText>
              <AppText variant="caption" color="#737373">
                {course.teacherCredentials}
              </AppText>
            </View>
            <ChevronRight size={18} color="#737373" />
          </Pressable>

          {/* Segmented Tabs */}
          <View style={styles.tabsRow}>
            {(['Curriculum', 'Details', 'Reviews'] as const).map(tab => {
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

          {/* Tab Content */}
          {activeTab === 'Curriculum' ? (
            <View style={styles.curriculumCard}>
              {course.chapters.map((chap, idx) => (
                <Pressable
                  key={chap.id}
                  onPress={() =>
                    navigation.navigate('LessonPlayer', {
                      courseId: course.id,
                      title: chap.title,
                      subtitle: `${course.teacherName} · Chapter ${idx + 1}`,
                      durationLabel: chap.duration.replace(' min', ''),
                    })
                  }
                  style={[
                    styles.chapterRow,
                    idx < course.chapters.length - 1 && styles.chapterDivider,
                  ]}
                >
                  <View
                    style={[
                      styles.chapIconBox,
                      chap.status === 'done'
                        ? styles.chapDone
                        : styles.chapPending,
                    ]}
                  >
                    {chap.status === 'done' ? (
                      <Check size={16} color="#16865B" strokeWidth={2.5} />
                    ) : chap.status === 'current' ? (
                      <Play size={15} color="#181818" />
                    ) : (
                      <Lock size={15} color="#181818" />
                    )}
                  </View>
                  <View style={styles.chapBody}>
                    <AppText variant="bodyMedium" color="#181818" style={styles.bold}>
                      {chap.title}
                    </AppText>
                    <AppText variant="caption" color="#737373">
                      {chap.duration}
                    </AppText>
                  </View>
                </Pressable>
              ))}
            </View>
          ) : activeTab === 'Details' ? (
            <View style={styles.curriculumCard}>
              <AppText variant="body" color="#4A4A4A">
                {course.whatYouGet}
              </AppText>
            </View>
          ) : (
            <View style={styles.curriculumCard}>
              <AppText variant="cardTitle" color="#181818" style={{ marginBottom: 4 }}>
                Ayesha Khan · ★ 5.0
              </AppText>
              <AppText variant="bodySmall" color="#6E6E6E">
                Very clear explanations and solved past paper examples. Helped me score 92% in board prep.
              </AppText>
            </View>
          )}

          {/* What you get */}
          <AppText variant="sectionTitle" color="#181818" style={styles.whatTitle}>
            What you get
          </AppText>
          <View style={styles.whatCard}>
            <AppText variant="bodySmall" color="#4A4A4A" style={styles.whatText}>
              {course.whatYouGet}
            </AppText>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Sticky Enroll Bar */}
      <View style={styles.footer}>
        <View>
          <AppText variant="caption" color="#737373">
            Price
          </AppText>
          <AppText variant="sectionTitle" color="#181818" style={styles.price}>
            {course.priceLabel}
          </AppText>
        </View>
        <Pressable
          onPress={() =>
            navigation.navigate('Checkout', { courseIds: [course.id] })
          }
          style={({ pressed }) => [
            styles.enrollBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <AppText variant="cardTitle" color="#181818" style={styles.bold}>
            Enroll now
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
  hero: {
    height: 220,
    backgroundColor: '#232329',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 32,
  },
  backBtn: {
    position: 'absolute',
    top: 48,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 3,
  },
  sheet: {
    backgroundColor: '#FAFAFA',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -22,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 24,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FDF4D0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 10,
  },
  badgeText: {
    fontFamily: 'Manrope-SemiBold',
  },
  title: {
    fontSize: 23,
    lineHeight: 30,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teacherCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 16,
    gap: 12,
  },
  teacherAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  teacherAvatarImg: {
    width: '100%',
    height: '100%',
  },
  teacherInfo: {
    flex: 1,
  },
  bold: {
    fontFamily: 'Manrope-SemiBold',
  },
  tabsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  tabPill: {
    flex: 1,
    height: 38,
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
  curriculumCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 20,
  },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  chapterDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  chapIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapDone: {
    backgroundColor: '#E6F5EE',
  },
  chapPending: {
    backgroundColor: '#FDF4D0',
  },
  chapBody: {
    flex: 1,
  },
  whatTitle: {
    fontSize: 18,
    marginBottom: 10,
  },
  whatCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  whatText: {
    lineHeight: 21,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 16,
  },
  price: {
    fontSize: 20,
  },
  enrollBtn: {
    flex: 1,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
