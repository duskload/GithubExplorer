import { StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '../../../shared/hooks/useThemedStyles';
import type { AppColors } from '../../../shared/styles/colors';
import { padding } from '../../../shared/theme/tokens';

export function EmptyResults() {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>No repositories found</Text>
      <Text style={styles.message}>Try a different search term.</Text>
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
  });
