export type SearchResult = {
  id: number;
  fullName: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  ownerAvatarUrl: string;
};

export type SearchRepositories = {
  items: SearchResult[];
  totalCount: number;
  nextPage: number | undefined;
};
