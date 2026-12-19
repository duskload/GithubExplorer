import { apiClient } from '../../../shared/api/client';
import type {
  SearchResult,
  SearchRepositories,
} from '../types/searchResultTypes.ts';

type SearchResultDto = {
  id: number;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  owner: { avatar_url: string };
};

type SearchDto = { items: SearchResultDto[]; total_count: number };

const PAGE_SIZE = 30;
const MAX_SEARCH_RESULTS = 1000; // GitHub Search only exposes the first 1,000 matches.
const AVATAR_SIZE = 96; // 32-point rows remain sharp on 3x displays.

function thumbnailAvatarUrl(url: string): string {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}s=${AVATAR_SIZE}`;
}

function mapSearchResult(dto: SearchResultDto): SearchResult {
  return {
    id: dto.id,
    fullName: dto.full_name,
    description: dto.description,
    language: dto.language,
    stars: dto.stargazers_count,
    forks: dto.forks_count,
    ownerAvatarUrl: thumbnailAvatarUrl(dto.owner.avatar_url),
  };
}

export async function searchRepositories(
  query: string,
  page: number,
  signal?: AbortSignal,
): Promise<SearchRepositories> {
  const { data } = await apiClient.get<SearchDto>('/search/repositories', {
    params: { q: query, per_page: PAGE_SIZE, page },
    signal,
  });

  const visibleTotal = Math.min(data.total_count, MAX_SEARCH_RESULTS);
  const hasNextPage =
    page * PAGE_SIZE < visibleTotal && data.items.length === PAGE_SIZE;

  return {
    items: data.items.map(mapSearchResult),
    totalCount: data.total_count,
    nextPage: hasNextPage ? page + 1 : undefined,
  };
}
