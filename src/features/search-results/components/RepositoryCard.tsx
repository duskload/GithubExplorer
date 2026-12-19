import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemedStyles } from '../../../shared/hooks/useThemedStyles';
import { padding } from '../../../shared/theme/tokens';
import { formatCount, formatDate } from '../../../shared/utils/format';

import type { SearchResult } from '../types/searchResultTypes';
import type { AppColors } from '../../../shared/styles/colors';

type Props = { repository: SearchResult; onPress: (fullName: string) => void };

export const RepositoryCard = memo(function RepositoryCardView({
  repository,
  onPress,
}: Props) {
  const styles = useThemedStyles(createStyles);

  const handlePress = () => {
    onPress(repository.fullName);
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${repository.fullName}`}
      onPress={handlePress}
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
        <Text numberOfLines={1} style={styles.meta}>
          ★ {formatCount(repository.stars)}
        </Text>
        <Text numberOfLines={1} style={styles.meta}>
          ⑂ {formatCount(repository.forks)}
        </Text>
        {repository.language ? (
          <Text numberOfLines={1} style={styles.language}>
            {repository.language}
          </Text>
        ) : null}
        <Text numberOfLines={1} style={styles.updated}>
          Updated: {formatDate(repository.updatedAt)}
        </Text>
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
      borderRadius: 8,
      padding: padding.lg,
      marginBottom: padding.md,
      height: 156,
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
      flex: 1,
    },
    metadata: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: padding.lg,
      gap: padding.sm,
    },
    meta: { color: colors.muted, fontSize: 13 },
    language: { color: colors.accent, fontSize: 13, flexShrink: 1 },
    updated: {
      color: colors.muted,
      fontSize: 12,
      marginLeft: 'auto',
      textAlign: 'right',
    },
  });
