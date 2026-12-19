import { apiClient } from '../../../shared/api/client';
import type { RepositoryDetails } from '../types/repositoryDetails';

type RepositoryDetailsDto = {
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  html_url: string;
  owner: { avatar_url: string };
  updated_at: string;
};

function mapRepositoryDetails(dto: RepositoryDetailsDto): RepositoryDetails {
  return {
    fullName: dto.full_name,
    description: dto.description,
    language: dto.language,
    stars: dto.stargazers_count,
    forks: dto.forks_count,
    openIssues: dto.open_issues_count,
    htmlUrl: dto.html_url,
    ownerAvatarUrl: dto.owner.avatar_url,
    updatedAt: dto.updated_at,
  };
}

export async function getRepository(
  fullName: string,
  signal?: AbortSignal,
): Promise<RepositoryDetails> {
  // Encode each path segment so owner/repo remains two segments.
  const path = fullName.split('/').map(encodeURIComponent).join('/');
  const { data } = await apiClient.get<RepositoryDetailsDto>(`/repos/${path}`, {
    signal,
  });
  return mapRepositoryDetails(data);
}
