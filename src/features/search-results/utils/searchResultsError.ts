import axios from 'axios';

export function getSearchResultsErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'The search timed out. Check your connection and try again.';
    }
    if (!error.response) {
      return 'Could not connect to GitHub. Check your connection and try again.';
    }
    if (error.response.status === 403 || error.response.status === 429) {
      return 'GitHub is limiting requests right now. Please try again later.';
    }
  }
  return 'Could not load repositories. Please try again.';
}
