export type SearchResult = {
  id: number;
  fullName: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  ownerAvatarUrl: string;
  updatedAt: string | null;
};

export type SearchRepositories = {
  items: SearchResult[];
  totalCount: number;
  nextPage: number | undefined;
};

export type SearchDto = { items: SearchResultDto[]; total_count: number };

export type SearchResultDto = {
  id: number;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at?: string | null;
  owner: { avatar_url: string };
};
