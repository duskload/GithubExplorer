import { apiClient } from '../../../shared/api/client';
import { Endpoints } from '../../../shared/api/endpoints.ts';
import type {
  RepositoryDetails,
  RepositoryDetailsDto,
} from '../types/repositoryDetails';

// Mapping api response to predictable model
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

  const { data } = await apiClient.get<RepositoryDetailsDto>(
    Endpoints.repositoryDetails(path),
    {
      signal,
    },
  );
  return mapRepositoryDetails(data);
}
