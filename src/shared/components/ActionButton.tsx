import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { padding } from '../theme/tokens';
import type { AppColors } from '../styles/colors';
import { useAppTheme } from '../theme/ThemeProvider';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

export function ActionButton({ label, onPress, disabled, style }: Props) {
  const { colors } = useAppTheme();
  const styles = React.useMemo(() => createStyles(colors), [colors]);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    button: {
      backgroundColor: colors.accent,
      borderRadius: 14,
      minHeight: 52,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: padding.xl,
    },
    disabled: { opacity: 0.45 },
    pressed: { opacity: 0.78 },
    label: { color: colors.buttonText, fontSize: 16, fontWeight: '700' },
  });
