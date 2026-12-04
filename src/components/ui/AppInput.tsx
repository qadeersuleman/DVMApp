import React from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { Search, X } from 'lucide-react-native';
import { useTheme } from '../../app/providers/ThemeProvider';
import { AppText } from './AppText';

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export function AppInput({
  label,
  error,
  helperText,
  leftIcon,
  rightElement,
  containerStyle,
  style,
  ...rest
}: AppInputProps) {
  const theme = useTheme();

  return (
    <View style={containerStyle}>
      {label ? (
        <AppText variant="label" style={styles.label}>
          {label}
        </AppText>
      ) : null}
      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: theme.colors.surface,
            borderColor: error ? theme.colors.error : theme.colors.border,
            borderRadius: theme.radius.md,
          },
        ]}
      >
        {leftIcon ? <View style={styles.leftIcon}>{leftIcon}</View> : null}
        <TextInput
          placeholderTextColor={theme.colors.muted}
          style={[
            theme.typography.body,
            styles.input,
            { color: theme.colors.text },
            style,
          ]}
          {...rest}
        />
        {rightElement ? (
          <View style={styles.rightElement}>{rightElement}</View>
        ) : null}
      </View>
      {error ? (
        <AppText
          variant="caption"
          color={theme.colors.error}
          style={styles.feedback}
        >
          {error}
        </AppText>
      ) : helperText ? (
        <AppText variant="caption" muted style={styles.feedback}>
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

export interface SearchFieldProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmitEditing?: () => void;
  containerStyle?: ViewStyle;
}

export function SearchField({
  value,
  onChangeText,
  placeholder = 'Search lectures, notes, batches...',
  onSubmitEditing,
  containerStyle,
}: SearchFieldProps) {
  const theme = useTheme();

  return (
    <AppInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      returnKeyType="search"
      onSubmitEditing={onSubmitEditing}
      accessibilityLabel="Search learning content"
      containerStyle={containerStyle}
      leftIcon={<Search size={18} color={theme.colors.muted} />}
      rightElement={
        value.length > 0 ? (
          <Pressable
            onPress={() => onChangeText('')}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            style={styles.clearButton}
          >
            <X size={16} color={theme.colors.muted} />
          </Pressable>
        ) : undefined
      }
    />
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: 6,
  },
  inputWrapper: {
    minHeight: 48,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  leftIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
  },
  rightElement: {
    marginLeft: 8,
  },
  clearButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feedback: {
    marginTop: 4,
  },
});
