import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { padding } from '../theme/tokens';
import type { AppColors } from '../styles/colors';
import { useAppTheme } from '../theme/ThemeProvider';
import { ActionButton } from './ActionButton';
import { useThemedStyles } from '../hooks/useThemedStyles';

type Props = {
  title: string;
  message?: string;
  loading?: boolean;
  actionLabel?: string;
  onAction?: () => void;
};

export function StateView({
  title,
  message,
  loading,
  actionLabel,
  onAction,
}: Props) {
  const { colors } = useAppTheme();
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator color={colors.accent} size="large" />
      ) : null}
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <ActionButton
          label={actionLabel}
          onPress={onAction}
          style={styles.action}
        />
      ) : null}
    </View>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: padding.xl,
    },
    title: {
      color: colors.text,
      fontSize: 20,
      fontWeight: '700',
      textAlign: 'center',
      marginTop: padding.lg,
    },
    message: {
      color: colors.muted,
      fontSize: 15,
      lineHeight: 22,
      textAlign: 'center',
      marginTop: padding.sm,
    },
    action: { marginTop: padding.xl },
  });
