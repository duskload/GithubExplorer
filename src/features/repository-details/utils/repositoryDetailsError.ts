import axios from 'axios';

export function getRepositoryDetailsErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'The request timed out. Check your connection and try again.';
    }
    if (!error.response) {
      return 'Could not connect to GitHub. Check your connection and try again.';
    }
    if (error.response.status === 403 || error.response.status === 429) {
      return 'GitHub is limiting requests right now. Please try again later.';
    }
    if (error.response.status === 404) {
      return 'This repository could not be found.';
    }
  }
  return 'Could not load this repository. Please try again.';
}
