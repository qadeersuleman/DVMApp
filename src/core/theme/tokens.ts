export const palette = {
  brand: {
    black: '#111111',
    charcoal: '#202020',
    charcoalSoft: '#2A2A2A',
    gold: '#F5C400',
    goldDeep: '#D6A900',
    goldSoft: '#FFF3BF',
    cream: '#FFF9E8',
  },
  light: {
    background: '#FFFDF7',
    surface: '#FFFFFF',
    surfaceElevated: '#FBF8EE',
    text: '#171717',
    textSecondary: '#4A4A4A',
    muted: '#777777',
    border: '#EAE6DA',
    divider: '#F0ECE0',
  },
  dark: {
    background: '#111111',
    surface: '#1D1D1D',
    surfaceElevated: '#262626',
    text: '#FFFFFF',
    textSecondary: '#D4D4D4',
    muted: '#B5B5B5',
    border: '#343434',
    divider: '#2B2B2B',
  },
  status: {
    success: '#16865B',
    successSoft: '#E6F5EE',
    warning: '#B7791F',
    warningSoft: '#FDF3E1',
    error: '#C63D45',
    errorSoft: '#FCEAEA',
    info: '#3677C8',
    infoSoft: '#EAF1FB',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  pill: 999,
} as const;

export const fontFamily = {
  regular: 'Manrope-Regular',
  medium: 'Manrope-Medium',
  semiBold: 'Manrope-SemiBold',
  bold: 'Manrope-Bold',
} as const;

export const typography = {
  display: {
    fontFamily: fontFamily.bold,
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.6,
  },
  screenTitle: {
    fontFamily: fontFamily.bold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: -0.4,
  },
  sectionTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 19,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  cardTitle: {
    fontFamily: fontFamily.semiBold,
    fontSize: 16,
    lineHeight: 22,
  },
  body: {
    fontFamily: fontFamily.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyMedium: {
    fontFamily: fontFamily.medium,
    fontSize: 15,
    lineHeight: 22,
  },
  bodySmall: {
    fontFamily: fontFamily.regular,
    fontSize: 13,
    lineHeight: 19,
  },
  caption: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
  },
  label: {
    fontFamily: fontFamily.semiBold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.3,
  },
} as const;

export type TypographyVariant = keyof typeof typography;
export type ThemeMode = 'light' | 'dark' | 'system';

export interface AppTheme {
  isDark: boolean;
  colors: {
    background: string;
    surface: string;
    surfaceElevated: string;
    text: string;
    textSecondary: string;
    muted: string;
    border: string;
    divider: string;
    primary: string;
    primaryDeep: string;
    primarySoft: string;
    onPrimary: string;
    brandBlack: string;
    brandCharcoal: string;
    cream: string;
    success: string;
    successSoft: string;
    warning: string;
    warningSoft: string;
    error: string;
    errorSoft: string;
    info: string;
    infoSoft: string;
  };
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  fontFamily: typeof fontFamily;
}

export function createAppTheme(isDark: boolean): AppTheme {
  const modeColors = isDark ? palette.dark : palette.light;
  return {
    isDark,
    colors: {
      ...modeColors,
      primary: palette.brand.gold,
      primaryDeep: palette.brand.goldDeep,
      primarySoft: isDark ? '#2B240A' : palette.brand.cream,
      onPrimary: palette.brand.black,
      brandBlack: palette.brand.black,
      brandCharcoal: palette.brand.charcoal,
      cream: palette.brand.cream,
      success: palette.status.success,
      successSoft: isDark ? '#122B21' : palette.status.successSoft,
      warning: palette.status.warning,
      warningSoft: isDark ? '#2E220D' : palette.status.warningSoft,
      error: palette.status.error,
      errorSoft: isDark ? '#321619' : palette.status.errorSoft,
      info: palette.status.info,
      infoSoft: isDark ? '#142338' : palette.status.infoSoft,
    },
    spacing,
    radius,
    typography,
    fontFamily,
  };
}
