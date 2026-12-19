import { useCallback, useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ActionButton } from '../../../shared/components/ActionButton';
import { StateView } from '../../../shared/components/StateView';
import { useThemedStyles } from '../../../shared/hooks/useThemedStyles';
import { RepositoryCard } from '../components/RepositoryCard';

import { padding } from '../../../shared/theme/tokens';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { formatCount } from '../../../shared/utils/format';
import { RootStackParamList, screenTypes } from '../../../app/navigation/types';
import { useRepositorySearch } from '../hooks/useRepositorySearch';
import { getSearchResultsErrorMessage } from '../utils/searchResultsError';

import type { SearchResult } from '../types/searchResultTypes.ts';
import type { AppColors } from '../../../shared/styles/colors';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'SearchResults'>;
const keyExtractor = (item: SearchResult) => String(item.id);
const emptyResults = (
  <StateView
    title="No repositories found"
    message="Try a different search term."
  />
);

export function SearchResultsScreen({ route, navigation }: Props) {
  const { colors } = useAppTheme();
  const styles = useThemedStyles(createStyles);
  const { query } = route.params;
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
    if (hasNextPage && !isFetching && !isFetchNextPageError) {
      await fetchNextPage();
    }
  }, [hasNextPage, isFetching, isFetchNextPageError, fetchNextPage]);

  const refresh = useCallback(() => {
    refetch();
  }, [refetch]);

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
        {search.isRefetchError ? (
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
    [styles, query, totalCount, search.isRefetchError, search.error, refresh],
  );

  const footer = useMemo(() => {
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
    search.isFetchingNextPage,
    search.isFetchNextPageError,
    search.error,
    colors.accent,
    styles,
    fetchNextPage,
  ]);

  if (search.isPending) {
    return (
      <SafeAreaView edges={['bottom']} style={styles.screen}>
        <StateView
          title="Searching repositories"
          message={`Finding projects for “${query}”`}
          loading
        />
      </SafeAreaView>
    );
  }

  if (search.isError && !search.data) {
    return (
      <SafeAreaView edges={['bottom']} style={styles.screen}>
        <StateView
          title="Search unavailable"
          message={getSearchResultsErrorMessage(search.error)}
          actionLabel="Try again"
          onAction={refresh}
        />
      </SafeAreaView>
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
        onRefresh={refresh}
        ListHeaderComponent={header}
        ListEmptyComponent={emptyResults}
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
