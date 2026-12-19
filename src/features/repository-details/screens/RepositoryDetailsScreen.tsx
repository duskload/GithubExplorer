import React from 'react';
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActionButton } from '../../../shared/components/ActionButton';
import { StateView } from '../../../shared/components/StateView';
import { padding } from '../../../shared/theme/tokens';
import type { AppColors } from '../../../shared/styles/colors';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { formatCount } from '../../../shared/utils/format';
import type { RootStackParamList } from '../../../app/navigation/types';
import { getRepository } from '../api/getRepository';
import { getRepositoryDetailsErrorMessage } from '../utils/repositoryDetailsError';

type Props = NativeStackScreenProps<RootStackParamList, 'RepositoryDetails'>;

export function RepositoryDetailsScreen({ route }: Props) {
  const { colors } = useAppTheme();

  const styles = React.useMemo(() => createStyles(colors), [colors]);

  const { fullName } = route.params;

  const repository = useQuery({
    queryKey: ['repository', fullName],
    queryFn: ({ signal }) => getRepository(fullName, signal),
    staleTime: 60_000,
    retry: 1,
  });

  if (repository.isPending) {
    return (
      <SafeAreaView edges={['bottom']} style={styles.screen}>
        <StateView title="Loading repository" loading />
      </SafeAreaView>
    );
  }

  if (repository.isError) {
    return (
      <SafeAreaView edges={['bottom']} style={styles.screen}>
        <StateView
          title="Repository unavailable"
          message={getRepositoryDetailsErrorMessage(repository.error)}
          actionLabel="Try again"
          onAction={() => {
            repository.refetch();
          }}
        />
      </SafeAreaView>
    );
  }

  const item = repository.data;
  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: item.ownerAvatarUrl }} style={styles.avatar} />
        <Text style={styles.eyebrow}>REPOSITORY</Text>
        <Text style={styles.title}>{item.fullName}</Text>
        <Text style={styles.description}>
          {item.description || 'No description provided.'}
        </Text>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.value}>{formatCount(item.stars)}</Text>
            <Text style={styles.statLabel}>Stars</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.value}>{formatCount(item.forks)}</Text>
            <Text style={styles.statLabel}>Forks</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.value}>{formatCount(item.openIssues)}</Text>
            <Text style={styles.statLabel}>Open issues</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Language</Text>
          <Text style={styles.infoValue}>
            {item.language || 'Not specified'}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Last updated</Text>
          <Text style={styles.infoValue}>
            {new Date(item.updatedAt).toLocaleDateString()}
          </Text>
        </View>
        <ActionButton
          label="Open on GitHub ↗"
          onPress={() => {
            Linking.openURL(item.htmlUrl).catch(() =>
              Alert.alert('Could not open GitHub', 'Please try again.'),
            );
          }}
          style={styles.button}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: padding.xl },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: 18,
      backgroundColor: colors.elevated,
      marginTop: padding.xl,
      marginBottom: padding.xl,
    },
    eyebrow: {
      color: colors.accent,
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 2,
    },
    title: {
      color: colors.text,
      fontSize: 30,
      fontWeight: '800',
      marginTop: padding.sm,
    },
    description: {
      color: colors.muted,
      fontSize: 16,
      lineHeight: 24,
      marginTop: padding.lg,
    },
    stats: {
      flexDirection: 'row',
      borderColor: colors.border,
      borderWidth: 1,
      borderRadius: 18,
      backgroundColor: colors.surface,
      paddingVertical: padding.xl,
      marginTop: padding.xxl,
    },
    stat: { flex: 1, alignItems: 'center' },
    value: { color: colors.text, fontSize: 19, fontWeight: '800' },
    statLabel: { color: colors.muted, fontSize: 12, marginTop: padding.xs },
    infoRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderBottomColor: colors.border,
      borderBottomWidth: 1,
      paddingVertical: padding.lg,
      gap: padding.lg,
    },
    infoLabel: { color: colors.muted },
    infoValue: {
      color: colors.text,
      fontWeight: '600',
      flexShrink: 1,
      textAlign: 'right',
    },
    button: { marginTop: padding.xxl },
  });
