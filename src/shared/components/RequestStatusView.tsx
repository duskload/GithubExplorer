import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useThemedStyles } from '../hooks/useThemedStyles';
import { useAppTheme } from '../theme/ThemeProvider';
import { padding } from '../theme/tokens';
import { ActionButton } from './ActionButton';

import type { AppColors } from '../styles/colors';

type Props =
  | {
      status: 'loading';
      title: string;
      message?: string;
      paused?: boolean;
    }
  | {
      status: 'error';
      title: string;
      message: string;
      onRetry?: () => void;
    };

export function RequestStatusView(props: Props) {
  const { colors } = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const showSpinner = props.status === 'loading' && !props.paused;

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <View style={styles.content}>
        {showSpinner ? (
          <ActivityIndicator color={colors.accent} size="large" />
        ) : null}
        <Text style={styles.title}>{props.title}</Text>
        {props.message ? (
          <Text style={styles.message}>{props.message}</Text>
        ) : null}
        {props.status === 'error' && props.onRetry ? (
          <ActionButton
            label="Try again"
            onPress={props.onRetry}
            style={styles.action}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: {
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
