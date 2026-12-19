import { useInfiniteQuery } from '@tanstack/react-query';

import { searchRepositories } from '../api/searchRepositories';

export function useRepositorySearch(query: string) {
  return useInfiniteQuery({
    queryKey: ['repositories', query],
    initialPageParam: 1,
    queryFn: ({ pageParam, signal }) =>
      searchRepositories(query, pageParam, signal),
    getNextPageParam: lastPage => lastPage.nextPage,
    staleTime: 60_000,
    // Search pages can hold up to 1,000 repositories; release inactive queries promptly.
    gcTime: 60_000,
    retry: 1,
  });
}
