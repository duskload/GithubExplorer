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

import { ActionButton } from '../../../shared/components/ActionButton';
import { RequestStatusView } from '../../../shared/components/RequestStatusView';
import { useIsOffline } from '../../../shared/hooks/useIsOffline';
import { useThemedStyles } from '../../../shared/hooks/useThemedStyles';
import { padding } from '../../../shared/theme/tokens';
import { formatCount } from '../../../shared/utils/format';
import { getRepository } from '../api/getRepository';
import { getRepositoryDetailsErrorMessage } from '../api/errors.ts';

import type { RootStackParamList } from '../../../app/navigation/types';
import type { AppColors } from '../../../shared/styles/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'RepositoryDetails'>;

export function RepositoryDetailsScreen({ route }: Props) {
  const offline = useIsOffline();
  const styles = useThemedStyles(createStyles);

  const { fullName } = route.params;

  const repository = useQuery({
    queryKey: ['repository', fullName],
    queryFn: ({ signal }) => getRepository(fullName, signal),
    staleTime: 60_000,
    retry: 1,
  });

  if (repository.isPending) {
    return (
      <RequestStatusView
        status="loading"
        title={offline ? 'You’re offline' : 'Loading repository'}
        message={
          offline
            ? 'Connect to the internet to load this repository. It will open when you reconnect.'
            : undefined
        }
        paused={offline}
      />
    );
  }

  if (repository.isError && !repository.data) {
    return (
      <RequestStatusView
        status="error"
        title={offline ? 'You’re offline' : 'Repository unavailable'}
        message={
          offline
            ? 'Connect to the internet to load this repository.'
            : getRepositoryDetailsErrorMessage(repository.error)
        }
        onRetry={
          offline
            ? undefined
            : () => {
                repository.refetch();
              }
        }
      />
    );
  }

  const item = repository.data;
  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        {!offline && repository.isError ? (
          <View style={styles.refreshError} accessibilityRole="alert">
            <Text style={styles.refreshErrorText}>
              Could not refresh. Showing previously loaded details.{' '}
              {getRepositoryDetailsErrorMessage(repository.error)}
            </Text>
            <ActionButton
              label="Retry refresh"
              disabled={repository.isFetching}
              onPress={() => {
                repository.refetch();
              }}
            />
          </View>
        ) : null}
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
          disabled={offline}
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
    refreshError: {
      backgroundColor: colors.surface,
      borderColor: colors.error,
      borderWidth: 1,
      borderRadius: 8,
      padding: padding.lg,
      marginBottom: padding.lg,
    },
    refreshErrorText: { color: colors.error, marginBottom: padding.md },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: 10,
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
      borderRadius: 8,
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
