import React from 'react';
import { Image, StyleSheet, View, type ViewStyle } from 'react-native';
import { AppText } from './AppText';

export interface CourseThumbnailProps {
  letter: string;
  color: string;
  textColor?: string;
  imageUrl?: string;
  size?: number;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function CourseThumbnail({
  letter,
  color,
  textColor = '#FFFFFF',
  imageUrl,
  size = 84,
  height,
  borderRadius = 14,
  style,
}: CourseThumbnailProps) {
  const boxHeight = height ?? size;

  return (
    <View
      style={[
        styles.box,
        {
          width: size,
          height: boxHeight,
          borderRadius,
          backgroundColor: color,
        },
        style,
      ]}
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={[StyleSheet.absoluteFill, { borderRadius }]}
          resizeMode="cover"
        />
      ) : null}
      <View style={styles.letterWrap}>
        <AppText
          variant="sectionTitle"
          color={textColor}
          style={styles.letter}
        >
          {letter}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    overflow: 'hidden',
    justifyContent: 'flex-end',
    padding: 10,
  },
  letterWrap: {
    zIndex: 1,
  },
  letter: {
    fontSize: 20,
    lineHeight: 24,
  },
});
