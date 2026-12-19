import { useCallback, useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '../../../shared/components/ActionButton';
import { RequestStatusView } from '../../../shared/components/RequestStatusView';
import { useIsOffline } from '../../../shared/hooks/useIsOffline';
import { useThemedStyles } from '../../../shared/hooks/useThemedStyles';
import { EmptyResults } from '../components/EmptyResults';
import { RepositoryCard } from '../components/RepositoryCard';

import { padding } from '../../../shared/theme/tokens';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { formatCount } from '../../../shared/utils/format';
import { screenTypes } from '../../../app/navigation/types';
import { useRepositorySearch } from '../hooks/useRepositorySearch';
import { getSearchResultsErrorMessage } from '../api/errors';

import type { RootStackParamList } from '../../../app/navigation/types';
import type { SearchResult } from '../types/searchResultTypes';
import type { AppColors } from '../../../shared/styles/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'SearchResults'>;

const keyExtractor = (item: SearchResult) => String(item.id);

export function SearchResultsScreen({ route, navigation }: Props) {
  const { query } = route.params;

  const { colors } = useAppTheme();
  const offline = useIsOffline();
  const styles = useThemedStyles(createStyles);
  const search = useRepositorySearch(query);
  const repositories = useMemo(
    () => search.data?.pages.flatMap(page => page.items) ?? [],
    [search.data],
  );

  const totalCount = search.data?.pages[0]?.totalCount;

  const openRepository = useCallback(
    (fullName: string) =>
      navigation.navigate(screenTypes.repositoryDetails, { fullName }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: SearchResult }) => (
      <RepositoryCard repository={item} onPress={openRepository} />
    ),
    [openRepository],
  );

  const {
    hasNextPage,
    isFetching,
    isFetchNextPageError,
    fetchNextPage,
    refetch,
  } = search;

  const loadMore = useCallback(async () => {
    if (!offline && hasNextPage && !isFetching && !isFetchNextPageError) {
      await fetchNextPage();
    }
  }, [offline, hasNextPage, isFetching, isFetchNextPageError, fetchNextPage]);

  const refresh = useCallback(() => {
    if (!offline) {
      refetch();
    }
  }, [offline, refetch]);

  const header = useMemo(
    () => (
      <View style={styles.header}>
        <Text style={styles.eyebrow}>SEARCH RESULTS</Text>
        <Text style={styles.title}>{query}</Text>
        <Text style={styles.subtitle}>
          {totalCount === undefined
            ? 'Results'
            : `${formatCount(totalCount)} repositories found`}
        </Text>
        {!offline && search.isRefetchError ? (
          <View style={styles.refreshError} accessibilityRole="alert">
            <Text style={styles.refreshErrorText}>
              Refresh failed. Showing previous results.{' '}
              {getSearchResultsErrorMessage(search.error)}
            </Text>
            <ActionButton label="Retry refresh" onPress={refresh} />
          </View>
        ) : null}
      </View>
    ),
    [
      styles,
      query,
      totalCount,
      offline,
      search.isRefetchError,
      search.error,
      refresh,
    ],
  );

  const footer = useMemo(() => {
    if (offline) {
      return null;
    }
    if (search.isFetchingNextPage) {
      return <ActivityIndicator color={colors.accent} style={styles.footer} />;
    }
    if (search.isFetchNextPageError) {
      return (
        <View style={styles.footer}>
          <Text style={styles.footerError}>
            {getSearchResultsErrorMessage(search.error)}
          </Text>
          <ActionButton label="Retry loading more" onPress={fetchNextPage} />
        </View>
      );
    }
    return null;
  }, [
    offline,
    search.isFetchingNextPage,
    search.isFetchNextPageError,
    search.error,
    colors.accent,
    styles,
    fetchNextPage,
  ]);

  if (search.isPending) {
    return (
      <RequestStatusView
        status="loading"
        title={offline ? 'You’re offline' : 'Searching repositories'}
        message={
          offline
            ? 'Connect to the internet to search. Results will load when you reconnect.'
            : `Finding projects for “${query}”`
        }
        paused={offline}
      />
    );
  }

  if (search.isError && !search.data) {
    return (
      <RequestStatusView
        status="error"
        title={offline ? 'You’re offline' : 'Search unavailable'}
        message={
          offline
            ? 'Connect to the internet to search repositories.'
            : getSearchResultsErrorMessage(search.error)
        }
        onRetry={offline ? undefined : refresh}
      />
    );
  }

  return (
    <SafeAreaView edges={['bottom']} style={styles.screen}>
      <FlashList
        data={repositories}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.content}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshing={search.isRefetching && !search.isFetchingNextPage}
        onRefresh={offline ? undefined : refresh}
        ListHeaderComponent={header}
        ListEmptyComponent={EmptyResults}
        ListFooterComponent={footer}
      />
    </SafeAreaView>
  );
}

const createStyles = (colors: AppColors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { paddingHorizontal: padding.lg, paddingBottom: padding.xxl },
    header: { paddingTop: padding.xl, paddingBottom: padding.xl },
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
    subtitle: { color: colors.muted, fontSize: 14, marginTop: padding.sm },
    footer: { padding: padding.xl },
    footerError: {
      color: colors.error,
      textAlign: 'center',
      marginBottom: padding.md,
    },
    refreshError: {
      backgroundColor: colors.surface,
      borderColor: colors.error,
      borderWidth: 1,
      borderRadius: 14,
      padding: padding.lg,
      marginTop: padding.xl,
    },
    refreshErrorText: {
      color: colors.error,
      fontSize: 14,
      lineHeight: 20,
      marginBottom: padding.md,
    },
  });
