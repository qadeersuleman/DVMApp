import React from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { ArrowLeft, Atom, FlaskConical } from 'lucide-react-native';
import { useTheme } from '../../../app/providers/ThemeProvider';
import { AppText } from '../../../components/ui/AppText';
import { palette } from '../../../core/theme/tokens';

export interface AuthWaveLayoutProps {
  title: string;
  subtitle: string;
  onBack?: () => void;
  children: React.ReactNode;
}

export function AuthWaveLayout({
  title,
  subtitle,
  onBack,
  children,
}: AuthWaveLayoutProps) {
  const theme = useTheme();
  const { width } = useWindowDimensions();

  const primaryColor = palette.brand.black;
  const accentColor = palette.brand.gold;
  const watermarkColor = theme.isDark ? '#FFFFFF' : palette.brand.black;

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.colors.background }]}
      edges={['top', 'bottom']}
    >
      {/* Top-left curved wave */}
      <View pointerEvents="none" style={styles.topWaveWrap}>
        <Svg width={width * 0.65} height={140} viewBox="0 0 260 140">
          <Path
            d="M0,0 L210,0 C175,52 105,86 0,122 Z"
            fill={accentColor}
          />
          <Path
            d="M0,0 L192,0 C158,46 92,78 0,108 Z"
            fill={primaryColor}
          />
        </Svg>
      </View>

      {/* Bottom curved wave */}
      <View pointerEvents="none" style={styles.bottomWaveWrap}>
        <Svg
          width={width}
          height={76}
          viewBox="0 0 400 76"
          preserveAspectRatio="none"
        >
          <Path
            d="M0,18 Q185,78 400,10 L400,76 L0,76 Z"
            fill={accentColor}
          />
          <Path
            d="M0,28 Q185,84 400,22 L400,76 L0,76 Z"
            fill={primaryColor}
          />
        </Svg>
      </View>

      {/* Subtle science watermarks */}
      <View pointerEvents="none" style={styles.watermarkLeft}>
        <Atom size={74} color={watermarkColor} strokeWidth={1.5} />
      </View>
      <View pointerEvents="none" style={styles.watermarkRight}>
        <FlaskConical size={74} color={watermarkColor} strokeWidth={1.5} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {onBack ? (
            <View style={styles.backRow}>
              <Pressable
                onPress={onBack}
                hitSlop={10}
                accessibilityRole="button"
                accessibilityLabel="Go back"
                style={[
                  styles.backButton,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                  },
                ]}
              >
                <ArrowLeft size={18} color={theme.colors.text} />
              </Pressable>
            </View>
          ) : (
            <View style={styles.topSpacer} />
          )}

          {/* Brand Logo + Tagline */}
          <View style={styles.brandSection}>
            <View
              style={
                theme.isDark ? styles.logoDarkBackdrop : styles.logoBackdrop
              }
            >
              <Image
                source={require('../../../assets/images/dreams-logo.png')}
                style={styles.logo}
                resizeMode="contain"
                accessibilityLabel="Dreams Virtual Academy logo"
              />
            </View>
            <AppText
              variant="caption"
              color={palette.brand.goldDeep}
              style={styles.tagline}
            >
              Learn • Prepare • Excel
            </AppText>
          </View>

          {/* Heading */}
          <View style={styles.headingSection}>
            <AppText
              variant="screenTitle"
              align="center"
              style={styles.title}
            >
              {title}
            </AppText>
            <AppText
              variant="bodySmall"
              align="center"
              color={theme.colors.textSecondary}
            >
              {subtitle}
            </AppText>
          </View>

          <View style={styles.formContainer}>{children}</View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  topWaveWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 0,
  },
  bottomWaveWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 0,
  },
  watermarkLeft: {
    position: 'absolute',
    top: 135,
    left: 14,
    opacity: 0.06,
    zIndex: 0,
  },
  watermarkRight: {
    position: 'absolute',
    top: 130,
    right: 16,
    opacity: 0.06,
    zIndex: 0,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 92,
  },
  topSpacer: {
    height: 36,
  },
  backRow: {
    paddingTop: 10,
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandSection: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 22,
  },
  logoBackdrop: {
    paddingVertical: 4,
  },
  logoDarkBackdrop: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  logo: {
    width: 220,
    height: 68,
  },
  tagline: {
    marginTop: 6,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  headingSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    marginBottom: 6,
  },
  formContainer: {
    width: '100%',
  },
});
