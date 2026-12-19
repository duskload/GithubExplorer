import React, { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { padding } from '../../../shared/theme/tokens';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { formatCount } from '../../../shared/utils/format';

import type { SearchResult } from '../types/searchResultTypes.ts';
import type { AppColors } from '../../../shared/styles/colors';

type Props = { repository: SearchResult; onPress: (fullName: string) => void };

export const RepositoryCard = memo(function RepositoryCardView({
  repository,
  onPress,
}: Props) {
  const { colors } = useAppTheme();

  const styles = React.useMemo(() => createStyles(colors), [colors]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${repository.fullName}`}
      onPress={() => onPress(repository.fullName)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.heading}>
        <Image
          source={{ uri: repository.ownerAvatarUrl }}
          style={styles.avatar}
        />
        <Text numberOfLines={1} style={styles.name}>
          {repository.fullName}
        </Text>
        <Text style={styles.chevron}>›</Text>
      </View>
      <Text numberOfLines={2} style={styles.description}>
        {repository.description || 'No description provided.'}
      </Text>
      <View style={styles.metadata}>
        <Text style={styles.meta}>★ {formatCount(repository.stars)}</Text>
        <Text style={styles.meta}>⑂ {formatCount(repository.forks)}</Text>
        {repository.language ? (
          <Text numberOfLines={1} style={styles.language}>
            {repository.language}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
});

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 18,
      padding: padding.lg,
      marginBottom: padding.md,
    },
    pressed: { opacity: 0.75 },
    heading: { flexDirection: 'row', alignItems: 'center' },
    avatar: {
      width: 32,
      height: 32,
      borderRadius: 10,
      backgroundColor: colors.elevated,
      marginRight: padding.md,
    },
    name: { flex: 1, color: colors.text, fontSize: 16, fontWeight: '700' },
    chevron: { color: colors.muted, fontSize: 25, marginLeft: padding.sm },
    description: {
      color: colors.muted,
      fontSize: 14,
      lineHeight: 21,
      marginTop: padding.md,
    },
    metadata: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: padding.lg,
      gap: padding.lg,
    },
    meta: { color: colors.muted, fontSize: 13 },
    language: { color: colors.accent, fontSize: 13, flexShrink: 1 },
  });
