export type RootStackParamList = {
  Search: undefined;
  SearchResults: { query: string };
  RepositoryDetails: { fullName: string };
};

export const screenTypes = {
  search: 'Search',
  searchResults: 'SearchResults',
  repositoryDetails: 'RepositoryDetails',
} as const;
