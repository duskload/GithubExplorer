export type RepositoryDetails = {
  fullName: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  htmlUrl: string;
  ownerAvatarUrl: string;
  updatedAt: string | null;
};

export type RepositoryDetailsDto = {
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  html_url: string;
  owner: { avatar_url: string };
  updated_at?: string | null;
};
