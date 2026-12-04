import React from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';
import { useTheme } from '../../app/providers/ThemeProvider';
import type { TypographyVariant } from '../../core/theme/tokens';

export interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: string;
  muted?: boolean;
  align?: TextStyle['textAlign'];
}

export function AppText({
  variant = 'body',
  color,
  muted = false,
  align,
  style,
  children,
  ...rest
}: AppTextProps) {
  const theme = useTheme();
  const tokenStyle = theme.typography[variant];
  const resolvedColor =
    color ?? (muted ? theme.colors.muted : theme.colors.text);

  return (
    <Text
      allowFontScaling
      style={[
        tokenStyle,
        { color: resolvedColor },
        align ? { textAlign: align } : undefined,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
