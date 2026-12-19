import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useIsOffline } from '../hooks/useIsOffline';
import { useThemedStyles } from '../hooks/useThemedStyles';
import { refreshConnectivity } from '../network/connectivity';
import type { AppColors } from '../styles/colors';
import { padding } from '../theme/tokens';

export function OfflineBanner() {
  const offline = useIsOffline();
  const styles = useThemedStyles(createStyles);

  if (!offline) {
    return null;
  }

  const handleRetry = () => {
    refreshConnectivity().catch(() => undefined);
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.banner}>
      <View style={styles.content}>
        <Text accessibilityRole="alert" style={styles.message}>
          You’re offline. Connect to load new data.
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Check connection"
          onPress={handleRetry}
          style={styles.retry}
        >
          <Text style={styles.retryText}>Check again</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    banner: {
      backgroundColor: colors.accentSoft,
      borderTopColor: colors.border,
      borderTopWidth: 1,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: padding.md,
      paddingHorizontal: padding.lg,
      paddingVertical: padding.sm,
    },
    message: { flex: 1, color: colors.text, fontSize: 13, lineHeight: 18 },
    retry: {
      minHeight: 44,
      justifyContent: 'center',
      paddingHorizontal: padding.sm,
    },
    retryText: { color: colors.accent, fontSize: 13, fontWeight: '700' },
  });
