import { apiClient } from '../../../shared/api/client';

import type {
  SearchDto,
  SearchResult,
  SearchRepositories,
  SearchResultDto,
} from '../types/searchResultTypes';

const SEARCH_REPOSITORIES_ENDPOINT = '/search/repositories';

// Page size
const PAGE_SIZE = 100;

// GitHub Search only exposes the first 1,000 matches.
const MAX_SEARCH_RESULTS = 1000;

// Make it explicit
const AVATAR_SIZE = 96;

function thumbnailAvatarUrl(url: string): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}s=${AVATAR_SIZE}`;
}

// Mapping data to predictable object structure
function mapSearchResult(dto: SearchResultDto): SearchResult {
  return {
    id: dto.id,
    fullName: dto.full_name,
    description: dto.description,
    language: dto.language,
    stars: dto.stargazers_count,
    forks: dto.forks_count,
    ownerAvatarUrl: thumbnailAvatarUrl(dto.owner.avatar_url),
    updatedAt: dto.updated_at ?? null,
  };
}

export async function searchRepositories(
  query: string,
  page: number,
  signal?: AbortSignal,
): Promise<SearchRepositories> {
  const { data } = await apiClient.get<SearchDto>(
    SEARCH_REPOSITORIES_ENDPOINT,
    {
      params: { q: query, per_page: PAGE_SIZE, page },
      signal,
    },
  );

  const visibleTotal = Math.min(data.total_count, MAX_SEARCH_RESULTS);
  const hasNextPage =
    page * PAGE_SIZE < visibleTotal && data.items.length === PAGE_SIZE;

  return {
    items: data.items.map(mapSearchResult),
    totalCount: data.total_count,
    nextPage: hasNextPage ? page + 1 : undefined,
  };
}
