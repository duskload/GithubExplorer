/**
 * @format
 */

import { apiClient } from '../src/shared/api/client';
import { searchRepositories } from '../src/features/search-results/api/searchRepositories';

jest.mock('../src/shared/api/client', () => ({
  apiClient: { get: jest.fn() },
}));

const get = apiClient.get as jest.Mock;

test('maps repository search data and stops paging after a short page', async () => {
  get.mockResolvedValueOnce({
    data: {
      total_count: 40,
      items: [
        {
          id: 1,
          full_name: 'owner/repo',
          description: 'Useful project',
          language: 'TypeScript',
          stargazers_count: 1200,
          forks_count: 42,
          open_issues_count: 3,
          html_url: 'https://github.com/owner/repo',
          owner: { avatar_url: 'https://example.com/avatar.png?v=4' },
          updated_at: '2026-01-01T00:00:00Z',
        },
      ],
    },
  });

  const page = await searchRepositories('react native', 1);

  expect(get).toHaveBeenCalledWith(
    '/search/repositories',
    expect.objectContaining({
      params: { q: 'react native', per_page: 100, page: 1 },
    }),
  );
  expect(page.items[0]?.fullName).toBe('owner/repo');
  expect(page.items[0]?.stars).toBe(1200);
  expect(page.items[0]?.updatedAt).toBe('2026-01-01T00:00:00Z');
  expect(page.items[0]?.ownerAvatarUrl).toBe(
    'https://example.com/avatar.png?v=4&s=96',
  );
  expect(page.nextPage).toBeUndefined();
});
