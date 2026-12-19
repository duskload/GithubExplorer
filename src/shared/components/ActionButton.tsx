import { Pressable, StyleSheet, Text } from 'react-native';
import type { ViewStyle } from 'react-native';
import { padding } from '../theme/tokens';
import type { AppColors } from '../styles/colors';
import { useThemedStyles } from '../hooks/useThemedStyles';

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

export function ActionButton({ label, onPress, disabled, style }: Props) {
  const styles = useThemedStyles(createStyles);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        style,
        disabled && styles.disabled,
        pressed && styles.pressed,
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
      borderRadius: 8,
      minHeight: 52,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: padding.xl,
    },
    disabled: { opacity: 0.45 },
    pressed: { opacity: 0.78 },
    label: { color: colors.buttonText, fontSize: 16, fontWeight: '700' },
  });
