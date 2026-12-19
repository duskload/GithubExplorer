export const BASE_URL: string = 'https://api.github.com';

export const Endpoints = {
  searchRepositories: '/search/repositories',
  repositoryDetails: (path: string) => `/repos/${path}`,
} as const;
