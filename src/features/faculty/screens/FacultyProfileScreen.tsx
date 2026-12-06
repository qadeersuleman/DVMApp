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
import { Star } from 'lucide-react-native';
import { AppText } from '../../../components/ui/AppText';
import { CourseThumbnail } from '../../../components/ui/CourseThumbnail';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { getFacultyById, UI_COURSES } from '../../../data/mock/uiScreensData';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'FacultyProfile'>;

export function FacultyProfileScreen({ navigation, route }: Props) {
  const teacher = getFacultyById(route.params?.facultyId);
  const courses = UI_COURSES.filter(c => teacher.courseIds.includes(c.id));
  const [following, setFollowing] = useState(false);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Faculty profile"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.profileTop}>
          <View style={styles.avatar}>
            {teacher.localPhoto ? (
              <Image
                source={teacher.localPhoto}
                style={styles.avatarImg}
                resizeMode="cover"
              />
            ) : (
              <AppText variant="display" color="#181818" style={styles.avatarText}>
                {teacher.initials}
              </AppText>
            )}
          </View>
          <AppText variant="screenTitle" color="#181818" style={styles.name}>
            {teacher.name}
          </AppText>
          <AppText variant="bodySmall" color="#737373">
            {teacher.credentials}
          </AppText>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {teacher.coursesCount}
            </AppText>
            <AppText variant="caption" color="#737373">
              Courses
            </AppText>
          </View>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {teacher.studentsLabel}
            </AppText>
            <AppText variant="caption" color="#737373">
              Students
            </AppText>
          </View>
          <View style={styles.statCard}>
            <AppText variant="sectionTitle" color="#181818">
              {teacher.rating.toFixed(1)}
            </AppText>
            <AppText variant="caption" color="#737373">
              Rating
            </AppText>
          </View>
        </View>

        {/* About */}
        <View style={styles.aboutCard}>
          <AppText variant="cardTitle" color="#181818" style={styles.aboutTitle}>
            About
          </AppText>
          <AppText variant="bodySmall" color="#6E6E6E" style={styles.aboutText}>
            {teacher.about}
          </AppText>
        </View>

        {/* Courses */}
        <AppText variant="sectionTitle" color="#181818" style={styles.sectionTitle}>
          Courses by {teacher.name.split(' ').slice(0, 2).join(' ')}
        </AppText>

        {courses.map(course => (
          <Pressable
            key={course.id}
            onPress={() =>
              navigation.navigate('CourseDetail', { courseId: course.id })
            }
            style={styles.courseCard}
          >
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
              <AppText variant="caption" color="#737373" style={styles.courseTeacher}>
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
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          onPress={() => setFollowing(prev => !prev)}
          style={[
            styles.followBtn,
            following && styles.followingBtn,
          ]}
        >
          <AppText
            variant="cardTitle"
            color={following ? '#FFFFFF' : '#181818'}
            style={styles.bold}
          >
            {following ? 'Following' : 'Follow teacher'}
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
  profileTop: {
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    fontSize: 28,
  },
  name: {
    fontSize: 22,
    marginBottom: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  aboutCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    marginBottom: 22,
  },
  aboutTitle: {
    marginBottom: 6,
  },
  aboutText: {
    lineHeight: 20,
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
  courseTeacher: {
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
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  followBtn: {
    height: 52,
    borderRadius: 16,
    backgroundColor: '#F2C52E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  followingBtn: {
    backgroundColor: '#181818',
  },
  bold: {
    fontFamily: 'Manrope-Bold',
  },
});
